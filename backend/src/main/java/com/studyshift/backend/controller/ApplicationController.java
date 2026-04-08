package com.studyshift.backend.controller;

import com.studyshift.backend.dto.ApplicationDtos;
import com.studyshift.backend.service.ApplicationService;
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
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @GetMapping
    public List<ApplicationDtos.ApplicationResponse> getApplications(@RequestParam(required = false) String studentUsername) {
        return applicationService.getApplications(studentUsername);
    }

    @PostMapping
    public ApplicationDtos.ApplicationResponse createApplication(@Valid @RequestBody ApplicationDtos.CreateApplicationRequest request) {
        return applicationService.createApplication(request);
    }

    @PatchMapping("/{id}/status")
    public ApplicationDtos.ApplicationResponse updateStatus(
            @PathVariable String id,
            @Valid @RequestBody ApplicationDtos.UpdateApplicationStatusRequest request
    ) {
        return applicationService.updateStatus(id, request);
    }
}
