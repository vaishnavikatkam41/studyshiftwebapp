package com.studyshift.backend.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public final class WorkHourDtos {

    private WorkHourDtos() {
    }

    public record CreateWorkHourRequest(
            @NotBlank String studentUsername,
            @NotBlank String date,
            @NotNull @DecimalMin(value = "0.1", inclusive = true) Double hours,
            @NotBlank
            @Pattern(regexp = "timer|manual", message = "Method must be timer or manual")
            String method
    ) {
    }

    public record UpdateWorkHourStatusRequest(
            @NotBlank
            @Pattern(regexp = "Approved|Rejected", message = "Status must be Approved or Rejected")
            String status
    ) {
    }

    public record WorkHourResponse(
            String id,
            String studentUsername,
            String date,
            Double hours,
            String method,
            String status,
            String submittedAt
    ) {
    }
}
