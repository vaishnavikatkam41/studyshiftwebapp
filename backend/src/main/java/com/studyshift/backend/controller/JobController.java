package com.studyshift.backend.controller;

import com.studyshift.backend.dto.JobDtos;
import com.studyshift.backend.service.JobService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @GetMapping
    public List<JobDtos.JobResponse> getJobs() {
        return jobService.getAllJobs();
    }

    @PostMapping
    public JobDtos.JobResponse createJob(@Valid @RequestBody JobDtos.CreateJobRequest request) {
        return jobService.createJob(request);
    }
}
