
package com.smartjobplanner.controller;

import com.smartjobplanner.dto.request.ProfileUpdateRequest;
import com.smartjobplanner.entity.User;
import com.smartjobplanner.repository.UserRepository;
import com.smartjobplanner.security.CustomUserDetails;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final UserRepository userRepository;

    public ProfileController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Get logged-in user's profile
    @GetMapping("/me")
    public ResponseEntity<ProfileResponse> getMyProfile(
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        User user = userDetails.getUser();

        return ResponseEntity.ok(buildProfileResponse(user));
    }

    // Update logged-in user's profile
    @PutMapping("/me")
    public ResponseEntity<ProfileResponse> updateMyProfile(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody ProfileUpdateRequest request) {

        User user = userDetails.getUser();

        user.setCollege(request.getCollege());
        user.setDegree(request.getDegree());
        user.setSpecialization(request.getSpecialization());
        user.setGraduationYear(request.getGraduationYear());
        user.setTargetRole(request.getTargetRole());
        user.setExperienceLevel(request.getExperienceLevel());
        user.setBio(request.getBio());
        user.setResumeUrl(request.getResumeUrl());

        User updatedUser = userRepository.save(user);

        return ResponseEntity.ok(buildProfileResponse(updatedUser));
    }

    // Build profile response
    private ProfileResponse buildProfileResponse(User user) {

        return new ProfileResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                user.getCollege(),
                user.getDegree(),
                user.getSpecialization(),
                user.getGraduationYear(),
                user.getTargetRole(),
                user.getExperienceLevel(),
                user.getBio(),
                user.getResumeUrl()
        );
    }

    public record ProfileResponse(
            Long userId,
            String fullName,
            String email,
            String role,
            String college,
            String degree,
            String specialization,
            Integer graduationYear,
            String targetRole,
            String experienceLevel,
            String bio,
            String resumeUrl
    ) {
    }
}
