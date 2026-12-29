package com.aayu.backend.user.repo;

import com.aayu.backend.user.domain.SeniorProfile;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SeniorProfileRepository extends JpaRepository<SeniorProfile, Integer> {
    Optional<SeniorProfile> findByUserId(Integer userId);
    Optional<SeniorProfile> findByConnectionCodeHash(String connectionCodeHash);
}