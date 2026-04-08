package com.studyshift.backend.repository;

import com.studyshift.backend.model.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobApplicationRepository extends JpaRepository<JobApplication, String> {
    List<JobApplication> findAllByStudentUsernameOrderByAppliedAtDesc(String studentUsername);
    boolean existsByJobIdAndStudentUsername(String jobId, String studentUsername);
}
