package com.aayu.backend.senior.web;

import com.aayu.backend.user.domain.Gender;
import com.aayu.backend.user.domain.SeniorProfile;
import java.time.LocalDate;

public record SeniorProfileResponse(
        Integer seniorId,
        Integer userId,
        LocalDate dateOfBirth,
        Gender gender,
        String address,
        String landmark,
        String city,
        String district,
        String state,
        String pincode,
        String bloodGroup,
        String medicalConditions,
        String emergencyNotes
) {
    public static SeniorProfileResponse from(SeniorProfile profile) {
        return new SeniorProfileResponse(
                profile.getId(),
                profile.getUserId(),
                profile.getDateOfBirth(),
                profile.getGender(),
                profile.getAddress(),
                profile.getLandmark(),
                profile.getCity(),
                profile.getDistrict(),
                profile.getState(),
                profile.getPincode(),
                profile.getBloodGroup(),
                profile.getMedicalConditions(),
                profile.getEmergencyNotes()
        );
    }
}
