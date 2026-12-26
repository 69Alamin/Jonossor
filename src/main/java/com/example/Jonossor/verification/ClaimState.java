package com.example.Jonossor.verification;

import com.example.Jonossor.model.enums.ClaimStatus;
import java.util.Set;

/** State pattern contract for the claim verification workflow. */
public interface ClaimState {
    boolean canTransitionTo(ClaimStatus target);
    Set<ClaimStatus> nextActions();
}
