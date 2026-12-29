package com.aayu.backend.auth.web;

import com.aayu.backend.common.api.ApiException;
import com.aayu.backend.user.domain.User;
import com.aayu.backend.user.repo.UserRepository;
import jakarta.validation.Valid;
import java.util.Locale;
import java.util.Map;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/me")
public class MeController {

    private final UserRepository users;
    private final PasswordEncoder encoder;

    public MeController(UserRepository users, PasswordEncoder encoder) {
        this.users = users;
        this.encoder = encoder;
    }

    @GetMapping
    public UserSummary me(@AuthenticationPrincipal Jwt jwt) {
        User user = getCurrentUser(jwt);
        return UserSummary.from(user);
    }

    @PatchMapping("/language")
    @Transactional
    public Map<String, String> updateLanguage(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody UpdateLanguageRequest request) {
        User user = getCurrentUser(jwt);
        user.setPreferredLanguage(request.language().trim().toLowerCase(Locale.ROOT));
        users.save(user);
        return Map.of("preferredLanguage", user.getPreferredLanguage());
    }

    @PutMapping("/password")
    @Transactional
    public Map<String, String> changePassword(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody ChangePasswordRequest request) {
        User user = getCurrentUser(jwt);
        if (!encoder.matches(request.currentPassword(), user.getPasswordHash())) {
            throw ApiException.badRequest("Current password is incorrect");
        }
        if (!request.newPassword().equals(request.confirmPassword())) {
            throw ApiException.badRequest("Passwords do not match");
        }
        user.setPasswordHash(encoder.encode(request.newPassword()));
        users.save(user);
        return Map.of("message", "Password updated successfully");
    }

    private User getCurrentUser(Jwt jwt) {
        Integer userId = Integer.valueOf(jwt.getSubject());
        return users.findById(userId)
                .orElseThrow(() -> ApiException.unauthorized("Account not found"));
    }
}
