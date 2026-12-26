package com.example.Jonossor.model;

import com.example.Jonossor.exception.InvalidOperationException;
import com.example.Jonossor.model.enums.ClaimStatus;
import com.example.Jonossor.verification.ClaimStates;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "claims")
public class Claim implements Verifiable {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "claim_text", nullable = false, columnDefinition = "TEXT")
    private String text;

    @Column(length = 2048)
    private String originalUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 24)
    private ClaimStatus status = ClaimStatus.UNVERIFIED;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private com.example.Jonossor.model.enums.VerificationLevel level;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "submitted_by_id", nullable = false)
    private User submittedBy;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_verifier_id")
    private User assignedVerifier;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "issue_id")
    private Issue issue;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "claim", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Evidence> evidence = new ArrayList<>();

    @OneToMany(mappedBy = "claim", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ClaimSource> sources = new ArrayList<>();

    @OneToMany(mappedBy = "claim", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("createdAt ASC")
    private List<VerificationRecord> verificationRecords = new ArrayList<>();

    public Claim() { }

    @Override
    public void submitForReview() {
        transitionTo(ClaimStatus.UNDER_REVIEW);
    }

    @Override
    public void assign(User verifier) {
        if (verifier == null) throw new InvalidOperationException("A verifier must be assigned.");
        if (status == ClaimStatus.UNVERIFIED) submitForReview();
        if (status != ClaimStatus.UNDER_REVIEW) {
            throw new InvalidOperationException("Only an unverified claim can be taken for review; use reopen for a final verdict.");
        }
        if (assignedVerifier != null && !assignedVerifier.getId().equals(verifier.getId()) && verifier.getRole() != com.example.Jonossor.model.enums.Role.ADMIN) {
            throw new InvalidOperationException("This claim is already assigned to another verifier.");
        }
        assignedVerifier = verifier;
    }

    @Override
    public void issueVerdict(ClaimStatus verdict) {
        if (verdict == null || verdict == ClaimStatus.UNVERIFIED || verdict == ClaimStatus.UNDER_REVIEW) {
            throw new InvalidOperationException("A final claim verdict is required.");
        }
        transitionTo(verdict);
    }

    public void release() {
        transitionTo(ClaimStatus.UNVERIFIED);
        assignedVerifier = null;
    }

    /** Re-open is the only permitted final-to-review action; the service also appends a correction record. */
    public void reopen(User verifier) {
        transitionTo(ClaimStatus.UNDER_REVIEW);
        assignedVerifier = verifier;
    }

    private void transitionTo(ClaimStatus next) {
        if (!ClaimStates.forStatus(status).canTransitionTo(next)) {
            throw new InvalidOperationException("Claim cannot transition from " + status + " to " + next + ".");
        }
        status = next;
    }

    public boolean isPubliclyVisible() {
        return issue == null || issue.isPubliclyVisible();
    }

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        if (createdAt == null) createdAt = now;
        if (updatedAt == null) updatedAt = now;
        if (status == null) status = ClaimStatus.UNVERIFIED;
    }

    @PreUpdate
    protected void onUpdate() { updatedAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getText() { return text; }
    public void setText(String text) { this.text = text; }
    public String getOriginalUrl() { return originalUrl; }
    public void setOriginalUrl(String originalUrl) { this.originalUrl = originalUrl; }
    public ClaimStatus getStatus() { return status; }
    public void setStatus(ClaimStatus status) { this.status = status; }
    public com.example.Jonossor.model.enums.VerificationLevel getLevel() { return level; }
    public void setLevel(com.example.Jonossor.model.enums.VerificationLevel level) { this.level = level; }
    public User getSubmittedBy() { return submittedBy; }
    public void setSubmittedBy(User submittedBy) { this.submittedBy = submittedBy; }
    public User getAssignedVerifier() { return assignedVerifier; }
    public void setAssignedVerifier(User assignedVerifier) { this.assignedVerifier = assignedVerifier; }
    public Issue getIssue() { return issue; }
    public void setIssue(Issue issue) { this.issue = issue; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    public List<Evidence> getEvidence() { return evidence; }
    public List<ClaimSource> getSources() { return sources; }
    public List<VerificationRecord> getVerificationRecords() { return verificationRecords; }
    public void addEvidence(Evidence item) { evidence.add(item); item.setClaim(this); }
    public void addSource(ClaimSource source) { sources.add(source); source.setClaim(this); }
    public void addVerificationRecord(VerificationRecord record) { verificationRecords.add(record); record.setClaim(this); }
}
