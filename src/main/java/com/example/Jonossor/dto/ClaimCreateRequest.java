package com.example.Jonossor.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ClaimCreateRequest(
        @NotBlank @Size(min = 20, max = 2000) String text,
        @Size(max = 2048) String originalUrl,
        Long issueId) { }
