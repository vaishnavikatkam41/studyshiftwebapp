package com.studyshift.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public final class FeedbackDtos {

    private FeedbackDtos() {
    }

    public record CreateFeedbackRequest(
            @NotBlank String from,
            @NotBlank
            @Pattern(regexp = "student|admin", message = "Role must be student or admin")
            String fromRole,
            @NotBlank String to,
            @NotBlank String message
    ) {
    }

    public record FeedbackResponse(
            String id,
            String from,
            String fromRole,
            String to,
            String message,
            String sentAt
    ) {
    }
}
