package com.aayu.backend.auth.web;

import jakarta.validation.constraints.*;

public record RegisterFamilyRequest(
        @NotBlank(message = "Full name is required") @Size(max = 100) String fullName,
        @NotBlank(message = "Email is required") @Email @Size(max = 150) String email,
        @NotBlank(message = "Mobile number is required")
        @Pattern(regexp = "^(\\+91)?[6-9]\\d{9}$", message = "Enter a valid 10-digit mobile number") String phone,
        @NotBlank(message = "Password is required") @Size(min = 8, max = 72) String password,
        @NotBlank(message = "Confirm your password") String confirmPassword,
        String address
) {}