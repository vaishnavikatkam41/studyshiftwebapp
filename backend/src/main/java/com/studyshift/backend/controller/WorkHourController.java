package com.studyshift.backend.controller;

import com.studyshift.backend.dto.WorkHourDtos;
import com.studyshift.backend.service.WorkHourService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/work-hours")
public class WorkHourController {

    private final WorkHourService workHourService;

    public WorkHourController(WorkHourService workHourService) {
        this.workHourService = workHourService;
    }

    @GetMapping
    public List<WorkHourDtos.WorkHourResponse> getWorkHours(@RequestParam(required = false) String studentUsername) {
        return workHourService.getWorkHours(studentUsername);
    }

    @PostMapping
    public WorkHourDtos.WorkHourResponse createWorkHour(@Valid @RequestBody WorkHourDtos.CreateWorkHourRequest request) {
        return workHourService.createWorkHour(request);
    }

    @PatchMapping("/{id}/status")
    public WorkHourDtos.WorkHourResponse updateStatus(
            @PathVariable String id,
            @Valid @RequestBody WorkHourDtos.UpdateWorkHourStatusRequest request
    ) {
        return workHourService.updateStatus(id, request);
    }
}
