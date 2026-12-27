
package com.smartjobplanner.dto.response;

import java.time.LocalDate;

public class ProgressResponse {

    private Long id;
    private LocalDate progressDate;
    private Integer studyMinutes;
    private Integer completedTasks;
    private Integer completedAssessments;
    private Integer dsaProblemsSolved;
    private String notes;

    public ProgressResponse() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getProgressDate() {
        return progressDate;
    }

    public void setProgressDate(LocalDate progressDate) {
        this.progressDate = progressDate;
    }

    public Integer getStudyMinutes() {
        return studyMinutes;
    }

    public void setStudyMinutes(Integer studyMinutes) {
        this.studyMinutes = studyMinutes;
    }

    public Integer getCompletedTasks() {
        return completedTasks;
    }

    public void setCompletedTasks(Integer completedTasks) {
        this.completedTasks = completedTasks;
    }

    public Integer getCompletedAssessments() {
        return completedAssessments;
    }

    public void setCompletedAssessments(Integer completedAssessments) {
        this.completedAssessments = completedAssessments;
    }

    public Integer getDsaProblemsSolved() {
        return dsaProblemsSolved;
    }

    public void setDsaProblemsSolved(Integer dsaProblemsSolved) {
        this.dsaProblemsSolved = dsaProblemsSolved;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
