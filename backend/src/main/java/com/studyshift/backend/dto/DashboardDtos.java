package com.studyshift.backend.dto;

import java.util.List;

public final class DashboardDtos {

    private DashboardDtos() {
    }

    public record DashboardStat(
            String label,
            String value
    ) {
    }

    public record StudentDashboardResponse(
            List<DashboardStat> stats
    ) {
    }

    public record AdminDashboardResponse(
            List<DashboardStat> stats
    ) {
    }
}
