package com.aayu.backend.auth.service;

import java.util.Locale;
import java.util.Optional;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.aayu.backend.auth.web.AuthResponse;
import com.aayu.backend.auth.web.LoginRequest;
import com.aayu.backend.auth.web.RefreshTokenRequest;
import com.aayu.backend.auth.web.RegisterDoctorRequest;
import com.aayu.backend.auth.web.RegisterFamilyRequest;
import com.aayu.backend.auth.web.RegisterSeniorRequest;
import com.aayu.backend.auth.web.UserSummary;
import com.aayu.backend.common.api.ApiException;
import com.aayu.backend.user.domain.AccountStatus;
import com.aayu.backend.user.domain.ApprovalStatus;
import com.aayu.backend.user.domain.Doctor;
import com.aayu.backend.user.domain.FamilyMember;
import com.aayu.backend.user.domain.Gender;
import com.aayu.backend.user.domain.RefreshToken;
import com.aayu.backend.user.domain.Role;
import com.aayu.backend.user.domain.SeniorProfile;
import com.aayu.backend.user.domain.User;
import com.aayu.backend.user.repo.DoctorRepository;
import com.aayu.backend.user.repo.FamilyMemberRepository;
import com.aayu.backend.user.repo.RefreshTokenRepository;
import com.aayu.backend.user.repo.SeniorProfileRepository;
import com.aayu.backend.user.repo.UserRepository;

@Service
public class AuthService {

    static final String LOGIN_ERROR = "Email/mobile or password is incorrect";

    private final UserRepository users;
    private final SeniorProfileRepository seniors;
    private final FamilyMemberRepository familyMembers;
    private final DoctorRepository doctors;
    private final RefreshTokenRepository refreshTokens;
    private final PasswordEncoder encoder;
    private final TokenService tokens;
    private final String dummyHash;

    public AuthService(
            UserRepository users,
            SeniorProfileRepository seniors,
            FamilyMemberRepository familyMembers,
            DoctorRepository doctors,
            RefreshTokenRepository refreshTokens,
            PasswordEncoder encoder,
            TokenService tokens) {
        this.users = users;
        this.seniors = seniors;
        this.familyMembers = familyMembers;
        this.doctors = doctors;
        this.refreshTokens = refreshTokens;
        this.encoder = encoder;
        this.tokens = tokens;
        this.dummyHash = encoder.encode("not-a-real-password");
    }

    @Transactional
    public AuthResponse registerSenior(RegisterSeniorRequest r) {
        User user = createBaseUser(r.fullName(), r.email(), r.phone(), r.password(), r.confirmPassword(), Role.SENIOR);

        SeniorProfile p = new SeniorProfile();
        p.setUserId(user.getId());
        p.setDateOfBirth(r.dateOfBirth());
        p.setGender(Gender.valueOf(r.gender().trim().toUpperCase(Locale.ROOT)));
        p.setAddress(r.address().trim());
        p.setLandmark(r.landmark());
        p.setCity(r.city().trim());
        p.setDistrict(r.district().trim());
        p.setState(r.state().trim());
        p.setPincode(r.pincode());
        p.setBloodGroup(r.bloodGroup());
        p.setMedicalConditions(r.medicalConditions());
        p.setEmergencyNotes(r.emergencyNotes());
        seniors.save(p);

        return buildResponse(user);
    }

    @Transactional
    public AuthResponse registerFamily(RegisterFamilyRequest r) {
        User user = createBaseUser(r.fullName(), r.email(), r.phone(), r.password(), r.confirmPassword(), Role.FAMILY_MEMBER);

        FamilyMember f = new FamilyMember();
        f.setUserId(user.getId());
        f.setAddress(r.address() != null ? r.address().trim() : null);
        familyMembers.save(f);

        return buildResponse(user);
    }

    @Transactional
    public AuthResponse registerDoctor(RegisterDoctorRequest r) {
        if (doctors.existsByRegistrationNumber(r.registrationNumber().trim())) {
            throw ApiException.conflict("This medical registration number is already registered");
        }

        User user = createBaseUser(r.fullName(), r.email(), r.phone(), r.password(), r.confirmPassword(), Role.DOCTOR);

        Doctor d = new Doctor();
        d.setUserId(user.getId());
        d.setSpecialization(r.specialization().trim());
        d.setQualification(r.qualification().trim());
        d.setExperienceYears(r.experienceYears() != null ? r.experienceYears() : 0);
        d.setRegistrationNumber(r.registrationNumber().trim());
        d.setClinicName(r.clinicName() != null ? r.clinicName().trim() : null);
        d.setClinicAddress(r.clinicAddress() != null ? r.clinicAddress().trim() : null);
        d.setConsultationFee(r.consultationFee());
        d.setApprovalStatus(ApprovalStatus.PENDING);
        doctors.save(d);

        return buildResponse(user);
    }

    @Transactional
    public AuthResponse login(LoginRequest r) {
        String id = r.identifier().trim();
        Optional<User> found = id.contains("@")
                ? users.findByEmail(id.toLowerCase(Locale.ROOT))
                : users.findByPhone(normalizePhone(id));

        User user = found.orElse(null);
        boolean passwordOk = encoder.matches(r.password(), user != null ? user.getPasswordHash() : dummyHash);

        if (user == null || !passwordOk || user.getRole() != r.role()) {
            throw ApiException.unauthorized(LOGIN_ERROR);
        }
        if (user.getAccountStatus() != AccountStatus.ACTIVE) {
            throw ApiException.forbidden("Your account is not active. Please contact support.");
        }

        if (user.getRole() == Role.DOCTOR) {
            Doctor doc = doctors.findByUserId(user.getId())
                    .orElseThrow(() -> ApiException.forbidden("Doctor profile not found."));
            if (doc.getApprovalStatus() == ApprovalStatus.PENDING) {
                throw ApiException.forbidden("Your doctor account is pending admin approval.");
            }
            if (doc.getApprovalStatus() == ApprovalStatus.REJECTED) {
                throw ApiException.forbidden("Your doctor registration was rejected. Please contact support.");
            }
        }

        return buildResponse(user);
    }

    @Transactional
    public AuthResponse refresh(RefreshTokenRequest r) {
        String hash = tokens.hashRefreshToken(r.refreshToken().trim());
        RefreshToken existing = refreshTokens.findByTokenHash(hash)
                .orElseThrow(() -> ApiException.unauthorized("Invalid refresh token"));

        if (existing.isRevoked() || !existing.getExpiresAt().isAfter(tokens.now())) {
            throw ApiException.unauthorized("Refresh token has expired or been revoked");
        }

        User user = existing.getUser();
        if (user.getAccountStatus() != AccountStatus.ACTIVE) {
            throw ApiException.forbidden("Your account is not active. Please contact support.");
        }

        existing.setRevoked(true);
        refreshTokens.save(existing);

        return buildResponse(user);
    }

    @Transactional
    public void logout(RefreshTokenRequest r) {
        String hash = tokens.hashRefreshToken(r.refreshToken().trim());
        refreshTokens.findByTokenHash(hash).ifPresent(rt -> {
            rt.setRevoked(true);
            refreshTokens.save(rt);
        });
    }

    private User createBaseUser(
            String fullName,
            String rawEmail,
            String rawPhone,
            String password,
            String confirmPassword,
            Role role) {
        if (!password.equals(confirmPassword)) {
            throw ApiException.badRequest("Passwords do not match");
        }
        String email = rawEmail.trim().toLowerCase(Locale.ROOT);
        String phone = normalizePhone(rawPhone);

        if (users.existsByEmail(email)) {
            throw ApiException.conflict("This email is already registered");
        }
        if (users.existsByPhone(phone)) {
            throw ApiException.conflict("This mobile number is already registered");
        }

        User user = new User();
        user.setFullName(fullName.trim());
        user.setEmail(email);
        user.setPhone(phone);
        user.setPasswordHash(encoder.encode(password));
        user.setRole(role);
        return users.save(user);
    }

    private AuthResponse buildResponse(User user) {
        String rawRefreshToken = tokens.generateRefreshToken();

        RefreshToken rt = new RefreshToken();
        rt.setUser(user);
        rt.setTokenHash(tokens.hashRefreshToken(rawRefreshToken));
        rt.setExpiresAt(tokens.refreshTokenExpiresAt());
        refreshTokens.save(rt);

        return new AuthResponse(
                tokens.createAccessToken(user),
                rawRefreshToken,
                "Bearer",
                tokens.expiresInSeconds(),
                UserSummary.from(user)
        );
    }

    static String normalizePhone(String raw) {
        String digits = raw.replaceAll("\\D", "");
        return digits.length() > 10 ? digits.substring(digits.length() - 10) : digits;
    }
}
