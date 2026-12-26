package com.example.Jonossor.service;

import com.example.Jonossor.model.enums.ClaimStatus;
import org.springframework.stereotype.Component;

@Component
public class DefaultReliabilityScoringStrategy implements ReliabilityScoringStrategy {
    @Override
    public int adjustmentFor(ClaimStatus verdict) {
        return switch (verdict) {
            case VERIFIED_TRUE -> 2;
            case FALSE -> -2;
            case UNVERIFIED, UNDER_REVIEW, MISLEADING -> 0;
        };
    }
}
