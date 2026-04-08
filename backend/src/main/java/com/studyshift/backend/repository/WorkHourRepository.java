package com.studyshift.backend.repository;

import com.studyshift.backend.model.WorkHour;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WorkHourRepository extends JpaRepository<WorkHour, String> {
    List<WorkHour> findAllByStudentUsernameOrderBySubmittedAtDesc(String studentUsername);
}
