package com.studyshift.backend.service;

import com.studyshift.backend.dto.FeedbackDtos;
import com.studyshift.backend.model.FeedbackMessage;
import com.studyshift.backend.model.Role;
import com.studyshift.backend.repository.FeedbackMessageRepository;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
public class FeedbackService {

    private final FeedbackMessageRepository feedbackMessageRepository;

    public FeedbackService(FeedbackMessageRepository feedbackMessageRepository) {
        this.feedbackMessageRepository = feedbackMessageRepository;
    }

    public List<FeedbackDtos.FeedbackResponse> getFeedback(String username, String role) {
        return feedbackMessageRepository.findAll().stream()
                .filter(message -> matchesUser(message, username, role))
                .sorted(Comparator.comparing(FeedbackMessage::getSentAt))
                .map(this::toResponse)
                .toList();
    }

    public FeedbackDtos.FeedbackResponse createFeedback(FeedbackDtos.CreateFeedbackRequest request) {
        FeedbackMessage message = new FeedbackMessage(
                request.from().trim(),
                Role.valueOf(request.fromRole().toUpperCase()),
                request.to().trim(),
                request.message().trim()
        );
        return toResponse(feedbackMessageRepository.save(message));
    }

    private boolean matchesUser(FeedbackMessage message, String username, String role) {
        if (username == null || username.isBlank()) {
            return true;
        }
        if ("admin".equalsIgnoreCase(role)) {
            return message.getSender().equalsIgnoreCase(username)
                    || message.getRecipient().equalsIgnoreCase(username)
                    || message.getSenderRole() == Role.STUDENT
                    || message.getRecipient().equalsIgnoreCase("admin");
        }
        return message.getSender().equalsIgnoreCase(username) || message.getRecipient().equalsIgnoreCase(username);
    }

    private FeedbackDtos.FeedbackResponse toResponse(FeedbackMessage message) {
        return new FeedbackDtos.FeedbackResponse(
                message.getId(),
                message.getSender(),
                message.getSenderRole().name().toLowerCase(),
                message.getRecipient(),
                message.getMessage(),
                message.getSentAt().toString()
        );
    }
}
