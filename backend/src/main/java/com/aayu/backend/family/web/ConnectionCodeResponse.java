package com.aayu.backend.family.web;

import java.time.LocalDateTime;

public record ConnectionCodeResponse(
        String code,
        String seniorName,
        LocalDateTime expiresAt
) {}
