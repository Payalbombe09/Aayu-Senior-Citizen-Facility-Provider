package com.aayu.backend.auth.web;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record RegisterDoctorRequest(
        @NotBlank(message = "Full name is required") @Size(max = 100) String fullName,
        @NotBlank(message = "Email is required") @Email @Size(max = 150) String email,
        @NotBlank(message = "Mobile number is required")
        @Pattern(regexp = "^(\\+91)?[6-9]\\d{9}$", message = "Enter a valid 10-digit mobile number") String phone,
        @NotBlank(message = "Password is required") @Size(min = 8, max = 72) String password,
        @NotBlank(message = "Confirm your password") String confirmPassword,
        @NotBlank(message = "Specialization is required") @Size(max = 150) String specialization,
        @NotBlank(message = "Qualification is required") @Size(max = 150) String qualification,
        @Min(0) Integer experienceYears,
        @NotBlank(message = "Registration number is required") @Size(max = 100) String registrationNumber,
        @Size(max = 150) String clinicName,
        String clinicAddress,
        @DecimalMin("0.00") BigDecimal consultationFee
) {}