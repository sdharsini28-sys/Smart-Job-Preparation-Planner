
package com.smartjobplanner.repository;

import com.smartjobplanner.entity.PreparationTask;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TaskRepository
        extends JpaRepository<PreparationTask, Long> {

    List<PreparationTask> findByPreparationPlanId(Long planId);

    List<PreparationTask> findByPreparationPlanIdOrderByDueDateAsc(
            Long planId);

    Optional<PreparationTask> findByIdAndPreparationPlanUserId(
            Long taskId, Long userId);

    List<PreparationTask> findByPreparationPlanUserId(Long userId);

    List<PreparationTask> findByPreparationPlanUserIdAndCompleted(
            Long userId, Boolean completed);

    List<PreparationTask> findByPreparationPlanIdAndCompleted(
            Long planId, Boolean completed);

    List<PreparationTask> findByDueDateBeforeAndCompleted(
            LocalDate date, Boolean completed);

    long countByPreparationPlanIdAndCompleted(
            Long planId, Boolean completed);
}
