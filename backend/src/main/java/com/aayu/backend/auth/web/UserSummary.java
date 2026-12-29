package com.aayu.backend.auth.web;

import com.aayu.backend.user.domain.Role;
import com.aayu.backend.user.domain.User;

public record UserSummary(
        Integer id,
        String fullName,
        String email,
        String phone,
        Role role,
        String preferredLanguage) {
    public static UserSummary from(User u) {
        return new UserSummary(u.getId(), u.getFullName(), u.getEmail(), u.getPhone(), u.getRole(), "en");
    }
}