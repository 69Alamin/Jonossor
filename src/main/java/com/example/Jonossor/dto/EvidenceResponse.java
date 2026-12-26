package com.example.Jonossor.dto;

import java.time.LocalDateTime;

public record EvidenceResponse(Long id, String displayType, String displayDescription, String description,
                               boolean approved, LocalDateTime createdAt, String originalFileName,
                               String contentType, Long sizeBytes, String url, String archiveUrl,
                               String fileUrl) { }
