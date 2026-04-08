package com.studyshift.backend.service;

import com.studyshift.backend.dto.JobDtos;
import com.studyshift.backend.model.Job;
import com.studyshift.backend.repository.JobRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Comparator;
import java.util.List;

@Service
public class JobService {

    private final JobRepository jobRepository;

    public JobService(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public List<JobDtos.JobResponse> getAllJobs() {
        return jobRepository.findAll().stream()
                .sorted(Comparator.comparing(Job::getCreatedAt).reversed())
                .map(this::toResponse)
                .toList();
    }

    public JobDtos.JobResponse createJob(JobDtos.CreateJobRequest request) {
        Job job = new Job(
                request.title().trim(),
                request.department().trim(),
                request.hoursPerWeek(),
                request.salary(),
                request.postedBy().trim()
        );
        return toResponse(jobRepository.save(job));
    }

    public Job findById(String id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));
    }

    private JobDtos.JobResponse toResponse(Job job) {
        return new JobDtos.JobResponse(
                job.getId(),
                job.getTitle(),
                job.getDepartment(),
                job.getHoursPerWeek(),
                job.getSalary(),
                job.getPostedBy(),
                job.getCreatedAt().toString()
        );
    }
}
