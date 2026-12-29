package com.aayu.backend.auth.web;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record RegisterSeniorRequest(
        @NotBlank(message = "Full name is required") @Size(max = 100) String fullName,
        @NotBlank(message = "Email is required") @Email(message = "Enter a valid email") @Size(max = 150) String email,
        @NotBlank(message = "Mobile number is required") @Pattern(regexp = "^(\\+91)?[6-9]\\d{9}$", message = "Enter a valid 10-digit mobile number") String phone,
        @NotBlank(message = "Password is required") @Size(min = 8, max = 72, message = "Password must be 8 to 72 characters") String password,
        @NotBlank(message = "Confirm your password") String confirmPassword,
        @NotNull(message = "Date of birth is required") @Past(message = "Date of birth must be in the past") LocalDate dateOfBirth,
        @NotBlank(message = "Gender is required") @Pattern(regexp = "Female|Male|Other|FEMALE|MALE|OTHER", message = "Gender must be Female, Male or Other") String gender,
        @NotBlank(message = "Address is required") @Size(max = 255) String address,
        @Size(max = 150) String landmark,
        @NotBlank(message = "City is required") @Size(max = 80) String city,
        @NotBlank(message = "District is required") @Size(max = 80) String district,
        @NotBlank(message = "State is required") @Size(max = 80) String state,
        @NotBlank(message = "Pincode is required") @Pattern(regexp = "^\\d{6}$", message = "Pincode must be 6 digits") String pincode,
        @Pattern(regexp = "^(A|B|AB|O)[+-]$", message = "Enter a valid blood group like B+") String bloodGroup,
        @Size(max = 500) String medicalConditions,
        @Size(max = 500) String emergencyNotes) {
}