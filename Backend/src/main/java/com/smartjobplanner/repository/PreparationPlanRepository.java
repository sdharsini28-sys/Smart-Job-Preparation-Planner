
package com.smartjobplanner.repository;

import com.smartjobplanner.entity.PreparationPlan;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PreparationPlanRepository
        extends JpaRepository<PreparationPlan, Long> {

    List<PreparationPlan> findByUserId(Long userId);

    List<PreparationPlan> findByUserIdOrderByCreatedAtDesc(Long userId);

    Optional<PreparationPlan> findByIdAndUserId(Long id, Long userId);

    List<PreparationPlan> findByUserIdAndStatusIgnoreCase(
            Long userId, String status);

    long countByUserIdAndStatusIgnoreCase(Long userId, String status);
}
