package com.example.Jonossor.model;

import com.example.Jonossor.model.enums.FlagStatus;
import com.example.Jonossor.model.enums.FlagTargetType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "content_flags")
public class Flag {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20)
    private FlagTargetType targetType;
    @Column(nullable = false)
    private Long targetId;
    @Column(nullable = false, length = 1000)
    private String reason;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "reporter_id", nullable = false)
    private User reporter;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20)
    private FlagStatus status = FlagStatus.OPEN;
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    @Column(length = 2000)
    private String resolutionNote;
    @PrePersist protected void onCreate() { if (createdAt == null) createdAt = LocalDateTime.now(); if (status == null) status = FlagStatus.OPEN; }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public FlagTargetType getTargetType() { return targetType; }
    public void setTargetType(FlagTargetType targetType) { this.targetType = targetType; }
    public Long getTargetId() { return targetId; }
    public void setTargetId(Long targetId) { this.targetId = targetId; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
    public User getReporter() { return reporter; }
    public void setReporter(User reporter) { this.reporter = reporter; }
    public FlagStatus getStatus() { return status; }
    public void setStatus(FlagStatus status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public String getResolutionNote() { return resolutionNote; }
    public void setResolutionNote(String resolutionNote) { this.resolutionNote = resolutionNote; }
}
