
package com.smartjobplanner.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.util.Map;

public class SkillAssessmentRequest {

    @NotNull(message = "Assessment ID is required")
    @Positive(message = "Assessment ID must be positive")
    private Long assessmentId;

    @NotNull(message = "Answers are required")
    @Size(min = 1, message = "Submit at least one answer")
    private Map<Long, String> answers;

    public SkillAssessmentRequest() {
    }

    public Long getAssessmentId() {
        return assessmentId;
    }

    public void setAssessmentId(Long assessmentId) {
        this.assessmentId = assessmentId;
    }

    public Map<Long, String> getAnswers() {
        return answers;
    }

    public void setAnswers(Map<Long, String> answers) {
        this.answers = answers;
    }
}
