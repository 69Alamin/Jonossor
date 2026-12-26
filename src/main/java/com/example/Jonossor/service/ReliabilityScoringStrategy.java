package com.example.Jonossor.service;

import com.example.Jonossor.model.enums.ClaimStatus;

/** Strategy pattern for source scoring; each cited source gets +2 for true, -2 for false, and 0 otherwise. */
public interface ReliabilityScoringStrategy {
    int adjustmentFor(ClaimStatus verdict);
}
