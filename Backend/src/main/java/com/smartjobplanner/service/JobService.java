package com.smartjobplanner.service;

import com.smartjobplanner.dto.request.JobRequest;
import com.smartjobplanner.entity.Job;
import com.smartjobplanner.exception.ResourceNotFoundException;
import com.smartjobplanner.repository.JobRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class JobService {
    private final JobRepository jobRepository;

    public JobService(JobRepository jobRepository) { this.jobRepository = jobRepository; }

    @Transactional(readOnly = true)
    public List<Job> getAllJobs() { return jobRepository.findAll(); }

    @Transactional(readOnly = true)
    public Job getJobById(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Job> searchJobs(String keyword) {
        if (keyword == null || keyword.isBlank()) return getAllJobs();
        String term = keyword.trim();
        return jobRepository.findByTitleContainingIgnoreCase(term);
    }

    public Job createJob(JobRequest request) {
        Job job = new Job();
        applyRequest(job, request);
        return jobRepository.save(job);
    }

    public Job updateJob(Long id, JobRequest request) {
        Job job = getJobById(id);
        applyRequest(job, request);
        return jobRepository.save(job);
    }

    public void deleteJob(Long id) {
        Job job = getJobById(id);
        jobRepository.delete(job);
    }

    private void applyRequest(Job job, JobRequest request) {
        job.setTitle(request.getTitle().trim());
        job.setCompany(request.getCompany());
        job.setLocation(request.getLocation());
        job.setEmploymentType(request.getEmploymentType());
        job.setExperienceLevel(request.getExperienceLevel());
        job.setDescription(request.getDescription());
        job.setRequiredSkills(request.getRequiredSkills());
        job.setApplicationUrl(request.getApplicationUrl());
    }
}
