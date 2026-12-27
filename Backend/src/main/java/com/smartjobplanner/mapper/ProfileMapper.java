
package com.smartjobplanner.mapper;

import com.smartjobplanner.dto.response.ProfileResponse;
import com.smartjobplanner.entity.User;
import com.smartjobplanner.entity.UserProfile;

public class ProfileMapper {

    private ProfileMapper() {
        // Prevent object creation for this utility class.
    }

    public static ProfileResponse toResponse(UserProfile profile) {

        if (profile == null) {
            return null;
        }

        ProfileResponse response = new ProfileResponse();

        response.setUserId(profile.getUser().getId());

        User user = profile.getUser();

        if (user != null) {
            response.setFullName(user.getFullName());
            response.setEmail(user.getEmail());
        }

        response.setCollege(profile.getCollege());
        response.setDegree(profile.getDegree());
        response.setSpecialization(profile.getSpecialization());
        response.setGraduationYear(profile.getGraduationYear());
        response.setTargetRole(profile.getTargetRole());
        response.setExperienceLevel(profile.getExperienceLevel());
        response.setBio(profile.getBio());
        response.setResumeUrl(profile.getResumeUrl());

        return response;
    }
}
