package com.aayu.backend.family.web;

import com.aayu.backend.user.domain.ConnectionStatus;
import com.aayu.backend.user.domain.RelationshipType;

public record ConnectionResponse(
        Integer relationshipId,
        Integer seniorId,
        String seniorName,
        String seniorCity,
        Integer familyMemberId,
        String familyName,
        String familyPhone,
        RelationshipType relationship,
        ConnectionStatus status,
        boolean canViewProfile,
        boolean canViewAppointments,
        boolean canViewMedicines,
        boolean canViewHealthRecords,
        boolean receiveSosNotifications,
        boolean primaryContact
) {}
