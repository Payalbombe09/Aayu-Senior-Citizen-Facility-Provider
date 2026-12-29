package com.aayu.backend.family.web;

public record UpdatePermissionsRequest(
        Boolean canViewProfile,
        Boolean canViewAppointments,
        Boolean canViewMedicines,
        Boolean canViewHealthRecords,
        Boolean receiveSosNotifications,
        Boolean primaryContact
) {}
