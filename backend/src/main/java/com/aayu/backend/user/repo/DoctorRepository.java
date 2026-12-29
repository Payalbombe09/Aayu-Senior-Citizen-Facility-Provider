package com.aayu.backend.user.repo;

import com.aayu.backend.user.domain.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface DoctorRepository extends JpaRepository<Doctor, Integer> {
    boolean existsByRegistrationNumber(String registrationNumber);
    Optional<Doctor> findByUserId(Integer userId);
}