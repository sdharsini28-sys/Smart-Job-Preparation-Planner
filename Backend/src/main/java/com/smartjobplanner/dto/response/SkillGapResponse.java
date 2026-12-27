
package com.smartjobplanner.dto.response;

public class SkillGapResponse {

    private Long skillId;
    private String skillName;
    private String category;
    private Integer requiredLevel;
    private Integer currentLevel;
    private Integer gap;
    private String status;
    private String recommendation;

    public SkillGapResponse() {
    }

    public SkillGapResponse(
            Long skillId,
            String skillName,
            String category,
            Integer requiredLevel,
            Integer currentLevel,
            String status,
            String recommendation) {

        this.skillId = skillId;
        this.skillName = skillName;
        this.category = category;
        this.requiredLevel = requiredLevel;
        this.currentLevel = currentLevel;
        this.gap = Math.max(0, requiredLevel - currentLevel);
        this.status = status;
        this.recommendation = recommendation;
    }

    public Long getSkillId() {
        return skillId;
    }

    public void setSkillId(Long skillId) {
        this.skillId = skillId;
    }

    public String getSkillName() {
        return skillName;
    }

    public void setSkillName(String skillName) {
        this.skillName = skillName;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Integer getRequiredLevel() {
        return requiredLevel;
    }

    public void setRequiredLevel(Integer requiredLevel) {
        this.requiredLevel = requiredLevel;
        calculateGap();
    }

    public Integer getCurrentLevel() {
        return currentLevel;
    }

    public void setCurrentLevel(Integer currentLevel) {
        this.currentLevel = currentLevel;
        calculateGap();
    }

    public Integer getGap() {
        return gap;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(String recommendation) {
        this.recommendation = recommendation;
    }

    private void calculateGap() {
        if (requiredLevel != null && currentLevel != null) {
            gap = Math.max(0, requiredLevel - currentLevel);
        } else {
            gap = null;
        }
    }
}
