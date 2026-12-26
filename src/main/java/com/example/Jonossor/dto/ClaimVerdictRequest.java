package com.example.Jonossor.dto;

import com.example.Jonossor.model.enums.ClaimStatus;
import com.example.Jonossor.model.enums.VerificationLevel;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record ClaimVerdictRequest(
        @NotNull ClaimStatus verdict,
        @NotBlank @Size(min = 50, max = 10000) String explanation,
        @NotNull VerificationLevel level,
        List<Long> sourceIds) { }
