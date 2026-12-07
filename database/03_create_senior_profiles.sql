USE Aayu_SeniorCare_db;

CREATE TABLE IF NOT EXISTS senior_profiles (
    senior_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    date_of_birth DATE,
    gender ENUM(
        'MALE',
        'FEMALE',
        'OTHER'
    ),
    address TEXT,
    landmark VARCHAR(200),
    city VARCHAR(100),
    district VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(10),
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),
    blood_group VARCHAR(5),
    medical_conditions TEXT,
    emergency_notes TEXT,
    connection_code_hash VARCHAR(255) UNIQUE,
    connection_code_expires_at DATETIME,
    connection_code_active BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_senior_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE

) ENGINE=InnoDB;
