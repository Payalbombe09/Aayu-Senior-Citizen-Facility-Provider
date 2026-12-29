package com.aayu.backend.user.repo;

import com.aayu.backend.user.domain.SeniorFamilyRelationship;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SeniorFamilyRelationshipRepository
        extends JpaRepository<SeniorFamilyRelationship, Integer> {
    List<SeniorFamilyRelationship> findByFamilyMemberId(Integer familyMemberId);
    List<SeniorFamilyRelationship> findBySeniorId(Integer seniorId);
    Optional<SeniorFamilyRelationship> findBySeniorIdAndFamilyMemberId(
            Integer seniorId, Integer familyMemberId);
}
