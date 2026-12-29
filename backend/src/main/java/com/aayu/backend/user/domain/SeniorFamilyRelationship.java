package com.aayu.backend.user.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "senior_family_relationships")
public class SeniorFamilyRelationship {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "relationship_id")
    private Integer id;

    @Column(name = "senior_id", nullable = false)
    private Integer seniorId;

    @Column(name = "family_member_id", nullable = false)
    private Integer familyMemberId;

    @Enumerated(EnumType.STRING)
    @Column(name = "relationship_type", nullable = false)
    private RelationshipType relationshipType;

    @Enumerated(EnumType.STRING)
    @Column(name = "connection_status")
    private ConnectionStatus connectionStatus = ConnectionStatus.PENDING;

    @Column(name = "is_primary_contact")
    private Boolean primaryContact = false;

    @Column(name = "can_view_profile")
    private Boolean canViewProfile = true;

    @Column(name = "can_view_appointments")
    private Boolean canViewAppointments = false;

    @Column(name = "can_view_medicines")
    private Boolean canViewMedicines = false;

    @Column(name = "can_view_health_records")
    private Boolean canViewHealthRecords = false;

    @Column(name = "receive_sos_notifications")
    private Boolean receiveSosNotifications = true;

    @Column(name = "requested_at", insertable = false, updatable = false)
    private LocalDateTime requestedAt;

    @Column(name = "approved_at")
    private LocalDateTime approvedAt;

    public Integer getId() { return id; }
    public Integer getSeniorId() { return seniorId; }
    public void setSeniorId(Integer seniorId) { this.seniorId = seniorId; }
    public Integer getFamilyMemberId() { return familyMemberId; }
    public void setFamilyMemberId(Integer familyMemberId) { this.familyMemberId = familyMemberId; }
    public RelationshipType getRelationshipType() { return relationshipType; }
    public void setRelationshipType(RelationshipType relationshipType) { this.relationshipType = relationshipType; }
    public ConnectionStatus getConnectionStatus() { return connectionStatus; }
    public void setConnectionStatus(ConnectionStatus connectionStatus) { this.connectionStatus = connectionStatus; }
    public Boolean getPrimaryContact() { return primaryContact; }
    public void setPrimaryContact(Boolean primaryContact) { this.primaryContact = primaryContact; }
    public Boolean getCanViewProfile() { return canViewProfile; }
    public void setCanViewProfile(Boolean canViewProfile) { this.canViewProfile = canViewProfile; }
    public Boolean getCanViewAppointments() { return canViewAppointments; }
    public void setCanViewAppointments(Boolean canViewAppointments) { this.canViewAppointments = canViewAppointments; }
    public Boolean getCanViewMedicines() { return canViewMedicines; }
    public void setCanViewMedicines(Boolean canViewMedicines) { this.canViewMedicines = canViewMedicines; }
    public Boolean getCanViewHealthRecords() { return canViewHealthRecords; }
    public void setCanViewHealthRecords(Boolean canViewHealthRecords) { this.canViewHealthRecords = canViewHealthRecords; }
    public Boolean getReceiveSosNotifications() { return receiveSosNotifications; }
    public void setReceiveSosNotifications(Boolean receiveSosNotifications) { this.receiveSosNotifications = receiveSosNotifications; }
    public LocalDateTime getRequestedAt() { return requestedAt; }
    public LocalDateTime getApprovedAt() { return approvedAt; }
    public void setApprovedAt(LocalDateTime approvedAt) { this.approvedAt = approvedAt; }
}
