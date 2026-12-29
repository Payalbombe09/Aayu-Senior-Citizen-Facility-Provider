package com.aayu.backend.family.web;

import com.aayu.backend.common.api.ApiException;
import com.aayu.backend.user.domain.ConnectionStatus;
import com.aayu.backend.user.domain.FamilyMember;
import com.aayu.backend.user.domain.RelationshipType;
import com.aayu.backend.user.domain.Role;
import com.aayu.backend.user.domain.SeniorFamilyRelationship;
import com.aayu.backend.user.domain.SeniorProfile;
import com.aayu.backend.user.domain.User;
import com.aayu.backend.user.repo.FamilyMemberRepository;
import com.aayu.backend.user.repo.SeniorFamilyRelationshipRepository;
import com.aayu.backend.user.repo.SeniorProfileRepository;
import com.aayu.backend.user.repo.UserRepository;
import jakarta.validation.Valid;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.HexFormat;
import java.util.List;
import java.util.Locale;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Family connection flow:
 * 1. Senior generates a 6-digit code (valid 10 minutes).
 * 2. Family member enters code + relationship -> request becomes PENDING.
 * 3. Senior approves or rejects the request.
 * 4. Family member sees only approved seniors with their real names.
 */
@RestController
@RequestMapping("/api/v1")
public class FamilyConnectionController {

    private final UserRepository users;
    private final SeniorProfileRepository seniors;
    private final FamilyMemberRepository familyMembers;
    private final SeniorFamilyRelationshipRepository relationships;
    private final SecureRandom random = new SecureRandom();

    public FamilyConnectionController(
            UserRepository users,
            SeniorProfileRepository seniors,
            FamilyMemberRepository familyMembers,
            SeniorFamilyRelationshipRepository relationships) {
        this.users = users;
        this.seniors = seniors;
        this.familyMembers = familyMembers;
        this.relationships = relationships;
    }

    // ---------- Senior side ----------

    @PostMapping("/senior/connection-code")
    @Transactional
    public ConnectionCodeResponse generateCode(@AuthenticationPrincipal Jwt jwt) {
        User user = requireRole(jwt, Role.SENIOR);
        SeniorProfile profile = seniors.findByUserId(user.getId())
                .orElseThrow(() -> ApiException.badRequest("Senior profile not found"));

        String code = String.format("%06d", random.nextInt(1_000_000));
        profile.setConnectionCodeHash(hash(code));
        profile.setConnectionCodeExpiresAt(LocalDateTime.now().plusMinutes(10));
        profile.setConnectionCodeActive(true);
        seniors.save(profile);

        return new ConnectionCodeResponse(
                code, user.getFullName(), profile.getConnectionCodeExpiresAt());
    }

    @GetMapping("/senior/family-requests")
    public List<ConnectionResponse> seniorRequests(@AuthenticationPrincipal Jwt jwt) {
        User user = requireRole(jwt, Role.SENIOR);
        SeniorProfile profile = seniors.findByUserId(user.getId())
                .orElseThrow(() -> ApiException.badRequest("Senior profile not found"));
        return relationships.findBySeniorId(profile.getId()).stream()
                .map(this::toResponse)
                .toList();
    }

    @PostMapping("/senior/family-requests/{id}/approve")
    @Transactional
    public ConnectionResponse approve(
            @AuthenticationPrincipal Jwt jwt, @PathVariable Integer id) {
        SeniorFamilyRelationship rel = ownRelationship(jwt, id);
        rel.setConnectionStatus(ConnectionStatus.APPROVED);
        rel.setApprovedAt(LocalDateTime.now());
        return toResponse(relationships.save(rel));
    }

    @PostMapping("/senior/family-requests/{id}/reject")
    @Transactional
    public ConnectionResponse reject(
            @AuthenticationPrincipal Jwt jwt, @PathVariable Integer id) {
        SeniorFamilyRelationship rel = ownRelationship(jwt, id);
        rel.setConnectionStatus(ConnectionStatus.REJECTED);
        rel.setApprovedAt(null);
        return toResponse(relationships.save(rel));
    }

    @PatchMapping("/senior/family-requests/{id}/permissions")
    @Transactional
    public ConnectionResponse permissions(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable Integer id,
            @RequestBody UpdatePermissionsRequest request) {
        SeniorFamilyRelationship rel = ownRelationship(jwt, id);
        if (request.canViewProfile() != null) rel.setCanViewProfile(request.canViewProfile());
        if (request.canViewAppointments() != null) rel.setCanViewAppointments(request.canViewAppointments());
        if (request.canViewMedicines() != null) rel.setCanViewMedicines(request.canViewMedicines());
        if (request.canViewHealthRecords() != null) rel.setCanViewHealthRecords(request.canViewHealthRecords());
        if (request.receiveSosNotifications() != null) rel.setReceiveSosNotifications(request.receiveSosNotifications());
        if (request.primaryContact() != null) rel.setPrimaryContact(request.primaryContact());
        return toResponse(relationships.save(rel));
    }

    // ---------- Family side ----------

    @PostMapping("/family/connect")
    @Transactional
    public ConnectionResponse connect(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody ConnectSeniorRequest request) {
        User user = requireRole(jwt, Role.FAMILY_MEMBER);
        FamilyMember member = familyMembers.findByUserId(user.getId())
                .orElseThrow(() -> ApiException.badRequest("Family profile not found"));

        SeniorProfile profile = seniors.findByConnectionCodeHash(hash(request.code().trim()))
                .filter(p -> Boolean.TRUE.equals(p.getConnectionCodeActive()))
                .filter(p -> p.getConnectionCodeExpiresAt() != null
                        && p.getConnectionCodeExpiresAt().isAfter(LocalDateTime.now()))
                .orElseThrow(() -> ApiException.badRequest(
                        "Invalid or expired senior connection code"));

        RelationshipType type = parseRelationship(request.relationship());

        SeniorFamilyRelationship rel = relationships
                .findBySeniorIdAndFamilyMemberId(profile.getId(), member.getId())
                .orElseGet(SeniorFamilyRelationship::new);

        if (rel.getConnectionStatus() == ConnectionStatus.APPROVED) {
            return toResponse(rel);
        }
        rel.setSeniorId(profile.getId());
        rel.setFamilyMemberId(member.getId());
        rel.setRelationshipType(type);
        rel.setConnectionStatus(ConnectionStatus.PENDING);
        rel.setApprovedAt(null);
        if (rel.getCanViewProfile() == null) rel.setCanViewProfile(true);
        if (rel.getCanViewAppointments() == null) rel.setCanViewAppointments(false);
        if (rel.getCanViewMedicines() == null) rel.setCanViewMedicines(false);
        if (rel.getCanViewHealthRecords() == null) rel.setCanViewHealthRecords(false);
        if (rel.getReceiveSosNotifications() == null) rel.setReceiveSosNotifications(true);
        if (rel.getPrimaryContact() == null) rel.setPrimaryContact(false);

        // Code is one-time use after a request is sent.
        profile.setConnectionCodeActive(false);
        seniors.save(profile);

        return toResponse(relationships.save(rel));
    }

    @GetMapping("/family/seniors")
    public List<ConnectionResponse> familySeniors(@AuthenticationPrincipal Jwt jwt) {
        User user = requireRole(jwt, Role.FAMILY_MEMBER);
        FamilyMember member = familyMembers.findByUserId(user.getId())
                .orElseThrow(() -> ApiException.badRequest("Family profile not found"));
        return relationships.findByFamilyMemberId(member.getId()).stream()
                .map(this::toResponse)
                .toList();
    }

    // ---------- Helpers ----------

    private SeniorFamilyRelationship ownRelationship(Jwt jwt, Integer id) {
        User user = requireRole(jwt, Role.SENIOR);
        SeniorProfile profile = seniors.findByUserId(user.getId())
                .orElseThrow(() -> ApiException.badRequest("Senior profile not found"));
        SeniorFamilyRelationship rel = relationships.findById(id)
                .orElseThrow(() -> ApiException.badRequest("Request not found"));
        if (!rel.getSeniorId().equals(profile.getId())) {
            throw ApiException.forbidden("This request does not belong to you");
        }
        return rel;
    }

    private User requireRole(Jwt jwt, Role role) {
        Integer userId = Integer.valueOf(jwt.getSubject());
        User user = users.findById(userId)
                .orElseThrow(() -> ApiException.unauthorized("Account not found"));
        if (user.getRole() != role) {
            throw ApiException.forbidden("This action is only for " + role);
        }
        return user;
    }

    private ConnectionResponse toResponse(SeniorFamilyRelationship rel) {
        SeniorProfile profile = seniors.findById(rel.getSeniorId()).orElse(null);
        User seniorUser = profile == null ? null
                : users.findById(profile.getUserId()).orElse(null);
        FamilyMember member = familyMembers.findById(rel.getFamilyMemberId()).orElse(null);
        User familyUser = member == null ? null
                : users.findById(member.getUserId()).orElse(null);
        return new ConnectionResponse(
                rel.getId(),
                rel.getSeniorId(),
                seniorUser == null ? "Senior" : seniorUser.getFullName(),
                profile == null ? null : profile.getCity(),
                rel.getFamilyMemberId(),
                familyUser == null ? "Family member" : familyUser.getFullName(),
                familyUser == null ? null : familyUser.getPhone(),
                rel.getRelationshipType(),
                rel.getConnectionStatus(),
                Boolean.TRUE.equals(rel.getCanViewProfile()),
                Boolean.TRUE.equals(rel.getCanViewAppointments()),
                Boolean.TRUE.equals(rel.getCanViewMedicines()),
                Boolean.TRUE.equals(rel.getCanViewHealthRecords()),
                Boolean.TRUE.equals(rel.getReceiveSosNotifications()),
                Boolean.TRUE.equals(rel.getPrimaryContact()));
    }

    private RelationshipType parseRelationship(String value) {
        String normalized = value.trim().toUpperCase(Locale.ROOT)
                .replace("-", "_").replace(" ", "_");
        try {
            return RelationshipType.valueOf(normalized);
        } catch (IllegalArgumentException ex) {
            throw ApiException.badRequest("Select a valid relationship");
        }
    }

    private String hash(String code) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(
                    digest.digest(code.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception ex) {
            throw new IllegalStateException("Cannot hash connection code", ex);
        }
    }
}
