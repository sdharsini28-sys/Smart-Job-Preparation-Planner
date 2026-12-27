
package com.smartjobplanner.repository;

import com.smartjobplanner.entity.DsaProblem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DsaProblemRepository
        extends JpaRepository<DsaProblem, Long> {

    List<DsaProblem> findByActiveTrue();

    List<DsaProblem> findByTopicIgnoreCase(String topic);

    List<DsaProblem> findByDifficultyIgnoreCase(String difficulty);

    List<DsaProblem> findByTopicIgnoreCaseAndActiveTrue(String topic);

    List<DsaProblem> findByDifficultyIgnoreCaseAndActiveTrue(
            String difficulty);

    List<DsaProblem> findByTopicIgnoreCaseAndDifficultyIgnoreCaseAndActiveTrue(
            String topic, String difficulty);

    List<DsaProblem> findByTitleContainingIgnoreCase(String title);
}
