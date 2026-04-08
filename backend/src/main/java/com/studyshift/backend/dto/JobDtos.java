package com.studyshift.backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public final class JobDtos {

    private JobDtos() {
    }

    public record CreateJobRequest(
            @NotBlank String title,
            @NotBlank String department,
            @NotNull @Min(1) Integer hoursPerWeek,
            @NotNull @Min(1) Integer salary,
            @NotBlank String postedBy
    ) {
    }

    public record JobResponse(
            String id,
            String title,
            String department,
            Integer hoursPerWeek,
            Integer salary,
            String postedBy,
            String createdAt
    ) {
    }
}
