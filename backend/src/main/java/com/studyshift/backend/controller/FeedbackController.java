package com.studyshift.backend.controller;

import com.studyshift.backend.dto.FeedbackDtos;
import com.studyshift.backend.service.FeedbackService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @GetMapping
    public List<FeedbackDtos.FeedbackResponse> getFeedback(
            @RequestParam(required = false) String username,
            @RequestParam(required = false) String role
    ) {
        return feedbackService.getFeedback(username, role);
    }

    @PostMapping
    public FeedbackDtos.FeedbackResponse createFeedback(@Valid @RequestBody FeedbackDtos.CreateFeedbackRequest request) {
        return feedbackService.createFeedback(request);
    }
}
