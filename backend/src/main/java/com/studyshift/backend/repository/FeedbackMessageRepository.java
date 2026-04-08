package com.studyshift.backend.repository;

import com.studyshift.backend.model.FeedbackMessage;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FeedbackMessageRepository extends JpaRepository<FeedbackMessage, String> {
}
