package com.example.Jonossor.model;

import com.example.Jonossor.model.enums.ClaimStatus;

/** Contract for claims that can enter the review and verdict workflow. */
public interface Verifiable {
    void submitForReview();
    void assign(User verifier);
    void issueVerdict(ClaimStatus verdict);
}
