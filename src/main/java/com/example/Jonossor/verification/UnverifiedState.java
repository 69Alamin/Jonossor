package com.example.Jonossor.verification;

import com.example.Jonossor.model.enums.ClaimStatus;
import java.util.Set;

public final class UnverifiedState implements ClaimState {
    @Override public boolean canTransitionTo(ClaimStatus target) { return target == ClaimStatus.UNDER_REVIEW; }
    @Override public Set<ClaimStatus> nextActions() { return Set.of(ClaimStatus.UNDER_REVIEW); }
}
