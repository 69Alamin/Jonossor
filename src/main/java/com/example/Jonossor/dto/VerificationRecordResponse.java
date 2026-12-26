package com.example.Jonossor.dto;

import com.example.Jonossor.model.enums.ClaimStatus;
import com.example.Jonossor.model.enums.VerificationLevel;
import java.time.LocalDateTime;

public record VerificationRecordResponse(Long id, ClaimStatus verdict, String explanation,
                                         String verifierName, VerificationLevel level,
                                         LocalDateTime createdAt, Long supersedesId) { }
