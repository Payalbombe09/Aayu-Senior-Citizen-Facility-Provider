package com.aayu.backend.family.web;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record ConnectSeniorRequest(
        @NotBlank(message = "Senior connection code is required")
        @Pattern(regexp = "^\\d{6}$", message = "Enter the 6-digit senior connection code")
        String code,

        @NotBlank(message = "Relationship is required")
        String relationship
) {}
