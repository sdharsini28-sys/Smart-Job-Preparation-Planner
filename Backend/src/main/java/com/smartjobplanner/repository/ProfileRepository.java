
package com.smartjobplanner.repository;

import com.smartjobplanner.entity.User;
import com.smartjobplanner.entity.UserProfile;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ProfileRepository extends JpaRepository<UserProfile, Long> {

    Optional<UserProfile> findByUser(User user);

    Optional<UserProfile> findByUserId(Long userId);

    boolean existsByUserId(Long userId);
}
