
package com.smartjobplanner.mapper;

import com.smartjobplanner.dto.response.UserResponse;
import com.smartjobplanner.entity.User;

public class UserMapper {

    private UserMapper() {
        // Prevent object creation for this utility class.
    }

    public static UserResponse toResponse(User user) {

        if (user == null) {
            return null;
        }

        UserResponse response = new UserResponse();

        response.setId(user.getId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setCreatedAt(user.getCreatedAt());

        return response;
    }
}
