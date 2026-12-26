package com.example.Jonossor.dto;

import com.example.Jonossor.model.enums.ClaimStatus;
import com.example.Jonossor.model.enums.VerificationLevel;
import java.time.LocalDateTime;
import java.util.List;

public record ClaimResponse(Long id, String text, String originalUrl, ClaimStatus status,
                            VerificationLevel level, Long issueId, String submittedByName,
                            String assignedVerifierName, LocalDateTime createdAt, LocalDateTime updatedAt,
                            List<EvidenceResponse> evidence, List<ClaimSourceResponse> sources,
                            List<VerificationRecordResponse> history) { }
