package com.example.Jonossor.verification;

import com.example.Jonossor.model.enums.ClaimStatus;
import java.util.Set;

public final class UnderReviewState implements ClaimState {
    private static final Set<ClaimStatus> ACTIONS = Set.of(ClaimStatus.UNVERIFIED, ClaimStatus.VERIFIED_TRUE,
            ClaimStatus.FALSE, ClaimStatus.MISLEADING);

    @Override public boolean canTransitionTo(ClaimStatus target) { return ACTIONS.contains(target); }
    @Override public Set<ClaimStatus> nextActions() { return ACTIONS; }
}
