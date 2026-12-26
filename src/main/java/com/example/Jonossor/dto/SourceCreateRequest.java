package com.example.Jonossor.dto;

import com.example.Jonossor.model.enums.SourceType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record SourceCreateRequest(
        @NotBlank @Size(max = 200) String name,
        @NotBlank @Size(max = 2048) String url,
        @NotNull SourceType type) { }
