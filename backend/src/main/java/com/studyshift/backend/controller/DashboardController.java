package com.studyshift.backend.controller;

import com.studyshift.backend.dto.DashboardDtos;
import com.studyshift.backend.service.DashboardService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/student/{username}")
    public DashboardDtos.StudentDashboardResponse getStudentDashboard(@PathVariable String username) {
        return dashboardService.getStudentDashboard(username);
    }

    @GetMapping("/admin")
    public DashboardDtos.AdminDashboardResponse getAdminDashboard() {
        return dashboardService.getAdminDashboard();
    }
}
