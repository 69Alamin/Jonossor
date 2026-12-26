package com.example.Jonossor.verification;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertThrows;

import com.example.Jonossor.exception.InvalidOperationException;
import com.example.Jonossor.model.Claim;
import com.example.Jonossor.model.enums.ClaimStatus;
import org.junit.jupiter.api.Test;

class ClaimStateTest {
    @Test
    void unverifiedCanOnlyEnterReview() {
        ClaimState state = new UnverifiedState();
        assertTrue(state.canTransitionTo(ClaimStatus.UNDER_REVIEW));
        assertFalse(state.canTransitionTo(ClaimStatus.VERIFIED_TRUE));
        assertFalse(state.canTransitionTo(ClaimStatus.FALSE));
    }

    @Test
    void reviewCanBeReleasedOrGivenAFinalVerdict() {
        ClaimState state = new UnderReviewState();
        assertTrue(state.canTransitionTo(ClaimStatus.UNVERIFIED));
        assertTrue(state.canTransitionTo(ClaimStatus.VERIFIED_TRUE));
        assertTrue(state.canTransitionTo(ClaimStatus.FALSE));
        assertTrue(state.canTransitionTo(ClaimStatus.MISLEADING));
    }

    @Test
    void finalVerdictStateCanOnlyReturnToReviewForExplicitReopen() {
        ClaimState state = new VerifiedState();
        assertTrue(state.canTransitionTo(ClaimStatus.UNDER_REVIEW));
        assertFalse(state.canTransitionTo(ClaimStatus.UNVERIFIED));
        assertFalse(state.canTransitionTo(ClaimStatus.FALSE));
    }

    @Test
    void invalidClaimTransitionThrowsAndReopenIsExplicit() {
        Claim claim = new Claim();
        assertThrows(InvalidOperationException.class, () -> claim.issueVerdict(ClaimStatus.VERIFIED_TRUE));
        claim.submitForReview();
        claim.issueVerdict(ClaimStatus.VERIFIED_TRUE);
        assertThrows(InvalidOperationException.class, () -> claim.release());
        claim.reopen(null);
        assertTrue(claim.getStatus() == ClaimStatus.UNDER_REVIEW);
    }
}
