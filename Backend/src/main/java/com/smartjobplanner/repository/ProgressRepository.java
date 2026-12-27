
package com.smartjobplanner.repository;

import com.smartjobplanner.entity.Progress;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface ProgressRepository extends JpaRepository<Progress, Long> {

    List<Progress> findByUserId(Long userId);

    List<Progress> findByUserIdOrderByProgressDateDesc(Long userId);

    Optional<Progress> findByUserIdAndProgressDate(
            Long userId, LocalDate progressDate);

    List<Progress> findByUserIdAndProgressDateBetweenOrderByProgressDateAsc(
            Long userId, LocalDate startDate, LocalDate endDate);

    Optional<Progress> findByIdAndUserId(Long id, Long userId);
}
