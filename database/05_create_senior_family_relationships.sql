USE Aayu_SeniorCare_db;

CREATE TABLE IF NOT EXISTS senior_family_relationships (
    relationship_id INT AUTO_INCREMENT PRIMARY KEY,
    senior_id INT NOT NULL,
    family_member_id INT NOT NULL,
    relationship_type ENUM(
        'SON',
        'DAUGHTER',
        'SPOUSE',
        'BROTHER',
        'SISTER',
        'OTHER'
    ) NOT NULL,
    connection_status ENUM(
        'PENDING',
        'APPROVED',
        'REJECTED',
        'REVOKED'
    ) DEFAULT 'PENDING',
    is_primary_contact BOOLEAN DEFAULT FALSE,
    can_view_profile BOOLEAN DEFAULT TRUE,
    can_view_appointments BOOLEAN DEFAULT FALSE,
    can_view_medicines BOOLEAN DEFAULT FALSE,
    can_view_health_records BOOLEAN DEFAULT FALSE,
    receive_sos_notifications BOOLEAN DEFAULT TRUE,
    requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_at DATETIME,
    CONSTRAINT fk_relationship_senior
        FOREIGN KEY (senior_id)
        REFERENCES senior_profiles(senior_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_relationship_family
        FOREIGN KEY (family_member_id)
        REFERENCES family_members(family_member_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT uq_senior_family
        UNIQUE (senior_id, family_member_id)

) ENGINE=InnoDB;
