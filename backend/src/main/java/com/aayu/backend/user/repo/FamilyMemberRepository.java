package com.aayu.backend.user.repo;

import com.aayu.backend.user.domain.FamilyMember;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FamilyMemberRepository extends JpaRepository<FamilyMember, Integer> {
    Optional<FamilyMember> findByUserId(Integer userId);
}