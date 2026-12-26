package com.example.Jonossor.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LinkEvidenceRequest(
        @NotBlank @Size(max = 2000) String description,
        @NotBlank @Size(max = 2048) String url,
        @Size(max = 2048) String archiveUrl) { }
