package com.studyshift.backend.service;

import com.studyshift.backend.dto.ApplicationDtos;
import com.studyshift.backend.model.ApplicationStatus;
import com.studyshift.backend.model.Job;
import com.studyshift.backend.model.JobApplication;
import com.studyshift.backend.repository.JobApplicationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Comparator;
import java.util.List;

@Service
public class ApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final JobService jobService;

    public ApplicationService(JobApplicationRepository jobApplicationRepository, JobService jobService) {
        this.jobApplicationRepository = jobApplicationRepository;
        this.jobService = jobService;
    }

    public List<ApplicationDtos.ApplicationResponse> getApplications(String studentUsername) {
        List<JobApplication> applications = studentUsername == null || studentUsername.isBlank()
                ? jobApplicationRepository.findAll().stream()
                    .sorted(Comparator.comparing(JobApplication::getAppliedAt).reversed())
                    .toList()
                : jobApplicationRepository.findAllByStudentUsernameOrderByAppliedAtDesc(studentUsername);
        return applications.stream().map(this::toResponse).toList();
    }

    public ApplicationDtos.ApplicationResponse createApplication(ApplicationDtos.CreateApplicationRequest request) {
        String studentUsername = request.studentUsername().trim();
        if (jobApplicationRepository.existsByJobIdAndStudentUsername(request.jobId(), studentUsername)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Application already exists for this job");
        }

        Job job = jobService.findById(request.jobId());
        JobApplication application = new JobApplication(job.getId(), job.getTitle(), studentUsername);
        return toResponse(jobApplicationRepository.save(application));
    }

    public ApplicationDtos.ApplicationResponse updateStatus(String id, ApplicationDtos.UpdateApplicationStatusRequest request) {
        JobApplication application = jobApplicationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
        application.setStatus(ApplicationStatus.valueOf(request.status().toUpperCase()));
        return toResponse(jobApplicationRepository.save(application));
    }

    private ApplicationDtos.ApplicationResponse toResponse(JobApplication application) {
        return new ApplicationDtos.ApplicationResponse(
                application.getId(),
                application.getJobId(),
                application.getJobTitle(),
                application.getStudentUsername(),
                titleCase(application.getStatus().name()),
                application.getAppliedAt().toString()
        );
    }

    private String titleCase(String value) {
        return value.charAt(0) + value.substring(1).toLowerCase();
    }
}
