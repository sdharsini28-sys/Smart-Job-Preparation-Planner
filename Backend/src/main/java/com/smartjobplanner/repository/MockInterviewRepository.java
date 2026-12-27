
package com.smartjobplanner.repository;

import com.smartjobplanner.entity.MockInterview;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MockInterviewRepository
        extends JpaRepository<MockInterview, Long> {

    List<MockInterview> findByUserId(Long userId);

    List<MockInterview> findByUserIdOrderByScheduledAtAsc(Long userId);

    List<MockInterview> findByUserIdOrderByCreatedAtDesc(Long userId);

    Optional<MockInterview> findByIdAndUserId(Long id, Long userId);

    List<MockInterview> findByUserIdAndStatusIgnoreCase(
            Long userId, String status);

    List<MockInterview> findByUserIdAndInterviewTypeIgnoreCase(
            Long userId, String interviewType);

    long countByUserIdAndStatusIgnoreCase(Long userId, String status);
}
