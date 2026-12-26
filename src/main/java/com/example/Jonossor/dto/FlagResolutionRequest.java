package com.example.Jonossor.dto;

import com.example.Jonossor.model.enums.FlagStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record FlagResolutionRequest(
        @NotNull FlagStatus status,
        @NotBlank @Size(max = 2000) String resolutionNote) { }
