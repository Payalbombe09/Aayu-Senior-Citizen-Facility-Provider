package com.aayu.backend.auth.web;

import com.aayu.backend.user.domain.Role;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record LoginRequest(
        @NotBlank(message = "Email or mobile number is required") String identifier,
        @NotBlank(message = "Password is required") String password,
        @NotNull(message = "Role is required") Role role) {
}