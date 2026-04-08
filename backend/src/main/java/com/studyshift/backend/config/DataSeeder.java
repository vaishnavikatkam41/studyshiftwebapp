package com.studyshift.backend.config;

import com.studyshift.backend.model.AppUser;
import com.studyshift.backend.model.FeedbackMessage;
import com.studyshift.backend.model.Job;
import com.studyshift.backend.model.JobApplication;
import com.studyshift.backend.model.Role;
import com.studyshift.backend.model.WorkHour;
import com.studyshift.backend.model.WorkLogMethod;
import com.studyshift.backend.repository.AppUserRepository;
import com.studyshift.backend.repository.FeedbackMessageRepository;
import com.studyshift.backend.repository.JobApplicationRepository;
import com.studyshift.backend.repository.JobRepository;
import com.studyshift.backend.repository.WorkHourRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDate;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedData(
            AppUserRepository appUserRepository,
            JobRepository jobRepository,
            JobApplicationRepository jobApplicationRepository,
            WorkHourRepository workHourRepository,
            FeedbackMessageRepository feedbackMessageRepository
    ) {
        return args -> {
            if (appUserRepository.count() == 0) {
                appUserRepository.saveAll(List.of(
                        new AppUser("student1", "student123", Role.STUDENT),
                        new AppUser("student2", "student123", Role.STUDENT),
                        new AppUser("admin", "admin123", Role.ADMIN)
                ));
            }

            if (jobRepository.count() == 0) {
                jobRepository.saveAll(List.of(
                        new Job("Library Assistant", "Central Library", 10, 5000, "admin"),
                        new Job("Lab Technician Helper", "Computer Science", 15, 7500, "admin"),
                        new Job("Campus Tour Guide", "Admissions Office", 8, 4000, "admin")
                ));
            }

            if (jobApplicationRepository.count() == 0) {
                Job firstJob = jobRepository.findAll().get(0);
                jobApplicationRepository.save(new JobApplication(firstJob.getId(), firstJob.getTitle(), "student1"));
            }

            if (workHourRepository.count() == 0) {
                workHourRepository.save(new WorkHour("student1", LocalDate.now().minusDays(1), 2.5, WorkLogMethod.MANUAL));
            }

            if (feedbackMessageRepository.count() == 0) {
                feedbackMessageRepository.save(
                        new FeedbackMessage("student1", Role.STUDENT, "admin", "Can you review my recent application?")
                );
            }
        };
    }
}
