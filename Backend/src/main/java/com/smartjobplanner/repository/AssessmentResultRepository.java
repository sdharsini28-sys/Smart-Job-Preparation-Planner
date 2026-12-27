
package com.smartjobplanner.repository;

import com.smartjobplanner.entity.AssessmentResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AssessmentResultRepository
        extends JpaRepository<AssessmentResult, Long> {

    List<AssessmentResult> findByUserId(Long userId);

    List<AssessmentResult> findByUserIdOrderByCompletedAtDesc(Long userId);

    Optional<AssessmentResult> findByIdAndUserId(Long id, Long userId);

    List<AssessmentResult> findByUserIdAndAssessmentId(
            Long userId, Long assessmentId);

    List<AssessmentResult> findByUserIdAndStatusIgnoreCase(
            Long userId, String status);
}
