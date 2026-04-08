package com.studyshift.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public final class ApplicationDtos {

    private ApplicationDtos() {
    }

    public record CreateApplicationRequest(
            @NotBlank String jobId,
            @NotBlank String studentUsername
    ) {
    }

    public record UpdateApplicationStatusRequest(
            @NotBlank
            @Pattern(regexp = "Approved|Rejected", message = "Status must be Approved or Rejected")
            String status
    ) {
    }

    public record ApplicationResponse(
            String id,
            String jobId,
            String jobTitle,
            String studentUsername,
            String status,
            String appliedAt
    ) {
    }
}
