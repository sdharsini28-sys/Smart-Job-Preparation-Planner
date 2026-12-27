
package com.smartjobplanner.mapper;

import com.smartjobplanner.dto.response.PreparationPlanResponse;
import com.smartjobplanner.entity.PreparationPlan;

public class PreparationPlanMapper {

    private PreparationPlanMapper() {
        // Prevent object creation for this utility class.
    }

    public static PreparationPlanResponse toResponse(
            PreparationPlan plan,
            long totalTasks,
            long completedTasks) {

        if (plan == null) {
            return null;
        }

        PreparationPlanResponse response =
                new PreparationPlanResponse();

        response.setId(plan.getId());
        response.setTitle(plan.getTitle());
        response.setTargetRole(plan.getTargetRole());
        response.setStartDate(plan.getStartDate());
        response.setTargetDate(plan.getTargetDate());
        response.setDailyStudyHours(plan.getDailyStudyHours());
        response.setProgressPercentage(plan.getProgressPercentage());
        response.setStatus(plan.getStatus());

        response.setTotalTasks(totalTasks);
        response.setCompletedTasks(completedTasks);

        return response;
    }
}
