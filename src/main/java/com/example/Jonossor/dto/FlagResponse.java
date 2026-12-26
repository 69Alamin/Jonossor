package com.example.Jonossor.dto;

import com.example.Jonossor.model.enums.FlagStatus;
import com.example.Jonossor.model.enums.FlagTargetType;
import java.time.LocalDateTime;

public record FlagResponse(Long id, FlagTargetType targetType, Long targetId, Long relatedClaimId, String reason,
                           String reporterName, FlagStatus status, LocalDateTime createdAt,
                           String resolutionNote) { }
