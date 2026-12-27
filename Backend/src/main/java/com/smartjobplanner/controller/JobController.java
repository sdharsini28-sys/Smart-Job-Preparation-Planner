package com.smartjobplanner.controller;

import com.smartjobplanner.dto.request.JobRequest;
import com.smartjobplanner.entity.Job;
import com.smartjobplanner.service.JobService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {
    private final JobService jobService;
    public JobController(JobService jobService) { this.jobService = jobService; }

    @GetMapping public List<Job> getAllJobs() { return jobService.getAllJobs(); }
    @GetMapping("/{id}") public Job getJob(@PathVariable Long id) { return jobService.getJobById(id); }
    @GetMapping("/search") public List<Job> searchJobs(@RequestParam(required = false) String keyword) { return jobService.searchJobs(keyword); }
    @PostMapping public ResponseEntity<Job> createJob(@Valid @RequestBody JobRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(jobService.createJob(request));
    }
    @PutMapping("/{id}") public Job updateJob(@PathVariable Long id, @Valid @RequestBody JobRequest request) {
        return jobService.updateJob(id, request);
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> deleteJob(@PathVariable Long id) {
        jobService.deleteJob(id);
        return ResponseEntity.noContent().build();
    }
}
