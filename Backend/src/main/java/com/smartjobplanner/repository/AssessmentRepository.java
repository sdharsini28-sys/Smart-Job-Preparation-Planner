
package com.smartjobplanner.repository;

import com.smartjobplanner.entity.Assessment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AssessmentRepository
        extends JpaRepository<Assessment, Long> {

    List<Assessment> findByActiveTrue();

    List<Assessment> findBySkillId(Long skillId);

    List<Assessment> findByDifficultyIgnoreCase(String difficulty);

    List<Assessment> findBySkillIdAndActiveTrue(Long skillId);
}
