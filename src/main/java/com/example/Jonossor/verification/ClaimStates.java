package com.example.Jonossor.verification;

import com.example.Jonossor.model.enums.ClaimStatus;

/** Maps persisted claim statuses to state objects. */
public final class ClaimStates {
    private static final ClaimState UNVERIFIED = new UnverifiedState();
    private static final ClaimState UNDER_REVIEW = new UnderReviewState();
    private static final ClaimState VERIFIED = new VerifiedState();

    private ClaimStates() { }

    public static ClaimState forStatus(ClaimStatus status) {
        if (status == null) return UNVERIFIED;
        return switch (status) {
            case UNVERIFIED -> UNVERIFIED;
            case UNDER_REVIEW -> UNDER_REVIEW;
            case VERIFIED_TRUE, FALSE, MISLEADING -> VERIFIED;
        };
    }
}
