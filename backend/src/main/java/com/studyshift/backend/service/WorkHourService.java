package com.studyshift.backend.service;

import com.studyshift.backend.dto.WorkHourDtos;
import com.studyshift.backend.model.WorkHour;
import com.studyshift.backend.model.WorkHourStatus;
import com.studyshift.backend.model.WorkLogMethod;
import com.studyshift.backend.repository.WorkHourRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;

@Service
public class WorkHourService {

    private final WorkHourRepository workHourRepository;

    public WorkHourService(WorkHourRepository workHourRepository) {
        this.workHourRepository = workHourRepository;
    }

    public List<WorkHourDtos.WorkHourResponse> getWorkHours(String studentUsername) {
        List<WorkHour> workHours = studentUsername == null || studentUsername.isBlank()
                ? workHourRepository.findAll().stream()
                    .sorted(Comparator.comparing(WorkHour::getSubmittedAt).reversed())
                    .toList()
                : workHourRepository.findAllByStudentUsernameOrderBySubmittedAtDesc(studentUsername);
        return workHours.stream().map(this::toResponse).toList();
    }

    public WorkHourDtos.WorkHourResponse createWorkHour(WorkHourDtos.CreateWorkHourRequest request) {
        WorkHour workHour = new WorkHour(
                request.studentUsername().trim(),
                LocalDate.parse(request.date()),
                request.hours(),
                WorkLogMethod.valueOf(request.method().toUpperCase())
        );
        return toResponse(workHourRepository.save(workHour));
    }

    public WorkHourDtos.WorkHourResponse updateStatus(String id, WorkHourDtos.UpdateWorkHourStatusRequest request) {
        WorkHour workHour = workHourRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Work hour record not found"));
        workHour.setStatus(WorkHourStatus.valueOf(request.status().toUpperCase()));
        return toResponse(workHourRepository.save(workHour));
    }

    private WorkHourDtos.WorkHourResponse toResponse(WorkHour workHour) {
        return new WorkHourDtos.WorkHourResponse(
                workHour.getId(),
                workHour.getStudentUsername(),
                workHour.getDate().toString(),
                workHour.getHours(),
                workHour.getMethod().name().toLowerCase(),
                titleCase(workHour.getStatus().name()),
                workHour.getSubmittedAt().toString()
        );
    }

    private String titleCase(String value) {
        return value.charAt(0) + value.substring(1).toLowerCase();
    }
}
