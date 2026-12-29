package com.aayu.backend.auth.web;

import com.aayu.backend.auth.service.AuthService;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthService auth;

    public AuthController(AuthService auth) {
        this.auth = auth;
    }

    @PostMapping("/register/senior")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse registerSenior(@Valid @RequestBody RegisterSeniorRequest request) {
        return auth.registerSenior(request);
    }

    @PostMapping("/register/family")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse registerFamily(@Valid @RequestBody RegisterFamilyRequest request) {
        return auth.registerFamily(request);
    }

    @PostMapping("/register/doctor")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse registerDoctor(@Valid @RequestBody RegisterDoctorRequest request) {
        return auth.registerDoctor(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return auth.login(request);
    }

    @PostMapping("/refresh")
    public AuthResponse refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return auth.refresh(request);
    }

    @PostMapping("/logout")
    public Map<String, String> logout(@Valid @RequestBody RefreshTokenRequest request) {
        auth.logout(request);
        return Map.of("message", "Logged out successfully");
    }
}