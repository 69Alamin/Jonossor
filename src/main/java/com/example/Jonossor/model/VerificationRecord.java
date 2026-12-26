package com.example.Jonossor.model;

import com.example.Jonossor.model.enums.ClaimStatus;
import com.example.Jonossor.model.enums.VerificationLevel;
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
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "verification_records")
public class VerificationRecord {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "claim_id", nullable = false)
    private Claim claim;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 24)
    private ClaimStatus verdict;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String explanation;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "verifier_id", nullable = false)
    private User verifier;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private VerificationLevel level;
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "supersedes_id")
    private VerificationRecord supersedes;

    @PrePersist protected void onCreate() { if (createdAt == null) createdAt = LocalDateTime.now(); }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Claim getClaim() { return claim; }
    public void setClaim(Claim claim) { this.claim = claim; }
    public ClaimStatus getVerdict() { return verdict; }
    public void setVerdict(ClaimStatus verdict) { this.verdict = verdict; }
    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
    public User getVerifier() { return verifier; }
    public void setVerifier(User verifier) { this.verifier = verifier; }
    public VerificationLevel getLevel() { return level; }
    public void setLevel(VerificationLevel level) { this.level = level; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public VerificationRecord getSupersedes() { return supersedes; }
    public void setSupersedes(VerificationRecord supersedes) { this.supersedes = supersedes; }
}
