package com.aayu.backend.user.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "senior_profiles")
public class SeniorProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "senior_id")
    private Integer id;

    @Column(name = "user_id")
    private Integer userId;

    private LocalDate dateOfBirth;

    @Enumerated(EnumType.STRING)
    private Gender gender;

    @Column(columnDefinition = "TEXT")
    private String address;

    private String landmark;
    private String city;
    private String district;
    private String state;
    private String pincode;
    private String bloodGroup;

    @Column(columnDefinition = "TEXT")
    private String medicalConditions;

    @Column(columnDefinition = "TEXT")
    private String emergencyNotes;

    @Column(name = "connection_code_hash")
    private String connectionCodeHash;

    @Column(name = "connection_code_expires_at")
    private LocalDateTime connectionCodeExpiresAt;

    @Column(name = "connection_code_active")
    private Boolean connectionCodeActive = false;

    public Integer getId() { return id; }
    public Integer getUserId() { return userId; }
    public void setUserId(Integer userId) { this.userId = userId; }
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(LocalDate dateOfBirth) { this.dateOfBirth = dateOfBirth; }
    public Gender getGender() { return gender; }
    public void setGender(Gender gender) { this.gender = gender; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getLandmark() { return landmark; }
    public void setLandmark(String landmark) { this.landmark = landmark; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }
    public String getState() { return state; }
    public void setState(String state) { this.state = state; }
    public String getPincode() { return pincode; }
    public void setPincode(String pincode) { this.pincode = pincode; }
    public String getBloodGroup() { return bloodGroup; }
    public void setBloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; }
    public String getMedicalConditions() { return medicalConditions; }
    public void setMedicalConditions(String medicalConditions) { this.medicalConditions = medicalConditions; }
    public String getEmergencyNotes() { return emergencyNotes; }
    public void setEmergencyNotes(String emergencyNotes) { this.emergencyNotes = emergencyNotes; }
    public String getConnectionCodeHash() { return connectionCodeHash; }
    public void setConnectionCodeHash(String connectionCodeHash) { this.connectionCodeHash = connectionCodeHash; }
    public LocalDateTime getConnectionCodeExpiresAt() { return connectionCodeExpiresAt; }
    public void setConnectionCodeExpiresAt(LocalDateTime connectionCodeExpiresAt) { this.connectionCodeExpiresAt = connectionCodeExpiresAt; }
    public Boolean getConnectionCodeActive() { return connectionCodeActive; }
    public void setConnectionCodeActive(Boolean connectionCodeActive) { this.connectionCodeActive = connectionCodeActive; }
}
