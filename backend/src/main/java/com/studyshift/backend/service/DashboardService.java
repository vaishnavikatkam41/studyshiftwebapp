package com.studyshift.backend.service;

import com.studyshift.backend.dto.DashboardDtos;
import com.studyshift.backend.model.ApplicationStatus;
import com.studyshift.backend.model.JobApplication;
import com.studyshift.backend.model.WorkHour;
import com.studyshift.backend.model.WorkHourStatus;
import com.studyshift.backend.repository.JobApplicationRepository;
import com.studyshift.backend.repository.JobRepository;
import com.studyshift.backend.repository.WorkHourRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    private final JobRepository jobRepository;
    private final JobApplicationRepository jobApplicationRepository;
    private final WorkHourRepository workHourRepository;

    public DashboardService(
            JobRepository jobRepository,
            JobApplicationRepository jobApplicationRepository,
            WorkHourRepository workHourRepository
    ) {
        this.jobRepository = jobRepository;
        this.jobApplicationRepository = jobApplicationRepository;
        this.workHourRepository = workHourRepository;
    }

    public DashboardDtos.StudentDashboardResponse getStudentDashboard(String username) {
        List<JobApplication> applications = jobApplicationRepository.findAllByStudentUsernameOrderByAppliedAtDesc(username);
        List<WorkHour> workHours = workHourRepository.findAllByStudentUsernameOrderBySubmittedAtDesc(username);
        long pendingApplications = applications.stream().filter(item -> item.getStatus() == ApplicationStatus.PENDING).count();
        double totalHours = workHours.stream().mapToDouble(WorkHour::getHours).sum();

        return new DashboardDtos.StudentDashboardResponse(List.of(
                new DashboardDtos.DashboardStat("Available Jobs", String.valueOf(jobRepository.count())),
                new DashboardDtos.DashboardStat("Hours Logged", String.format("%.1f", totalHours)),
                new DashboardDtos.DashboardStat("Pending Applications", String.valueOf(pendingApplications))
        ));
    }

    public DashboardDtos.AdminDashboardResponse getAdminDashboard() {
        long pendingApplications = jobApplicationRepository.findAll().stream()
                .filter(item -> item.getStatus() == ApplicationStatus.PENDING)
                .count();
        long pendingHours = workHourRepository.findAll().stream()
                .filter(item -> item.getStatus() == WorkHourStatus.PENDING)
                .count();

        return new DashboardDtos.AdminDashboardResponse(List.of(
                new DashboardDtos.DashboardStat("Total Jobs", String.valueOf(jobRepository.count())),
                new DashboardDtos.DashboardStat("Pending Applications", String.valueOf(pendingApplications)),
                new DashboardDtos.DashboardStat("Hours to Review", String.valueOf(pendingHours))
        ));
    }
}
