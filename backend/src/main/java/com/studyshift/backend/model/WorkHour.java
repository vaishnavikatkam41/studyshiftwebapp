package com.studyshift.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "work_hours")
public class WorkHour {

    @Id
    private String id;

    @Column(nullable = false)
    private String studentUsername;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private Double hours;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private WorkLogMethod method;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private WorkHourStatus status;

    @Column(nullable = false)
    private Instant submittedAt;

    public WorkHour() {
    }

    public WorkHour(String studentUsername, LocalDate date, Double hours, WorkLogMethod method) {
        this.id = UUID.randomUUID().toString();
        this.studentUsername = studentUsername;
        this.date = date;
        this.hours = hours;
        this.method = method;
        this.status = WorkHourStatus.PENDING;
        this.submittedAt = Instant.now();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getStudentUsername() {
        return studentUsername;
    }

    public void setStudentUsername(String studentUsername) {
        this.studentUsername = studentUsername;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public Double getHours() {
        return hours;
    }

    public void setHours(Double hours) {
        this.hours = hours;
    }

    public WorkLogMethod getMethod() {
        return method;
    }

    public void setMethod(WorkLogMethod method) {
        this.method = method;
    }

    public WorkHourStatus getStatus() {
        return status;
    }

    public void setStatus(WorkHourStatus status) {
        this.status = status;
    }

    public Instant getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(Instant submittedAt) {
        this.submittedAt = submittedAt;
    }
}
