package com.example.Jonossor.dto;

import com.example.Jonossor.model.enums.FlagTargetType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record FlagCreateRequest(
        @NotNull FlagTargetType targetType,
        @NotNull @Positive Long targetId,
        @NotBlank @Size(min = 5, max = 1000) String reason) { }
