package com.example.Jonossor.verification;

import com.example.Jonossor.model.enums.ClaimStatus;
import java.util.Set;

/** Shared final state for all recorded verdicts; re-opening is handled by an explicit correction action. */
public final class VerifiedState implements ClaimState {
    @Override public boolean canTransitionTo(ClaimStatus target) { return target == ClaimStatus.UNDER_REVIEW; }
    @Override public Set<ClaimStatus> nextActions() { return Set.of(ClaimStatus.UNDER_REVIEW); }
}
