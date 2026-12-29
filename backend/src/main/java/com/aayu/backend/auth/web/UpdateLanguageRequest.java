package com.aayu.backend.auth.web;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateLanguageRequest(
        @NotBlank(message = "Language is required")
        @Size(min = 2, max = 10, message = "Language code must be between 2 and 10 characters")
        String language
) {}
