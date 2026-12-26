package com.example.Jonossor.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

import com.example.Jonossor.dto.ClaimVerdictRequest;
import com.example.Jonossor.exception.InvalidVerdictException;
import com.example.Jonossor.mapper.ClaimMapper;
import com.example.Jonossor.model.Claim;
import com.example.Jonossor.model.Source;
import com.example.Jonossor.model.User;
import com.example.Jonossor.model.VerificationRecord;
import com.example.Jonossor.model.enums.ClaimStatus;
import com.example.Jonossor.model.enums.Role;
import com.example.Jonossor.model.enums.SourceType;
import com.example.Jonossor.model.enums.VerificationLevel;
import com.example.Jonossor.repository.ClaimRepository;
import com.example.Jonossor.repository.ClaimSourceRepository;
import com.example.Jonossor.repository.EvidenceRepository;
import com.example.Jonossor.repository.IssueRepository;
import com.example.Jonossor.repository.SourceRepository;
import com.example.Jonossor.repository.UserRepository;
import com.example.Jonossor.repository.VerificationRecordRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class VerificationServiceTest {
    @Mock private ClaimRepository claimRepository;
    @Mock private ClaimSourceRepository claimSourceRepository;
    @Mock private EvidenceRepository evidenceRepository;
    @Mock private VerificationRecordRepository verificationRecordRepository;
    @Mock private SourceRepository sourceRepository;
    @Mock private IssueRepository issueRepository;
    @Mock private UserRepository userRepository;
    @Mock private FileStorageService fileStorageService;
    private ClaimService claimService;

    @BeforeEach
    void setUp() {
        claimService = new ClaimService(claimRepository, claimSourceRepository, evidenceRepository,
                verificationRecordRepository, sourceRepository, issueRepository, userRepository,
                new ClaimMapper(), fileStorageService, new DefaultReliabilityScoringStrategy());
    }

    @Test
    void verdictRequiresApprovedEvidenceOrLinkedSource() {
        User verifier = user(3L, "verifier@example.invalid", Role.VERIFIER);
        Claim claim = claim(20L, verifier);
        when(userRepository.findByEmail(verifier.getEmail())).thenReturn(Optional.of(verifier));
        when(claimRepository.findById(20L)).thenReturn(Optional.of(claim));

        assertThrows(InvalidVerdictException.class, () -> claimService.issueVerdict(20L,
                verdict(ClaimStatus.VERIFIED_TRUE, List.of()), verifier.getEmail()));
    }

    @Test
    void correctionVerdictCreatesRecordThatSupersedesPriorRecord() {
        User verifier = user(3L, "verifier@example.invalid", Role.VERIFIER);
        Claim claim = claim(21L, verifier);
        VerificationRecord previous = new VerificationRecord();
        previous.setId(71L); previous.setVerdict(ClaimStatus.FALSE); previous.setExplanation("The earlier fictional record was incomplete.");
        previous.setVerifier(verifier); previous.setLevel(VerificationLevel.COMMUNITY); previous.setCreatedAt(LocalDateTime.now().minusDays(1));
        claim.addVerificationRecord(previous);
        Source source = new Source(); source.setId(10L); source.setName("Fictional archive"); source.setType(SourceType.ORGANIZATION); source.setReliabilityScore(50);
        when(userRepository.findByEmail(verifier.getEmail())).thenReturn(Optional.of(verifier));
        when(claimRepository.findById(21L)).thenReturn(Optional.of(claim));
        when(sourceRepository.findById(10L)).thenReturn(Optional.of(source));
        when(claimSourceRepository.findByClaim_IdAndSource_Id(21L, 10L)).thenReturn(Optional.empty());
        when(claimRepository.save(any(Claim.class))).thenAnswer(invocation -> invocation.getArgument(0));

        claimService.issueVerdict(21L, verdict(ClaimStatus.VERIFIED_TRUE, List.of(10L)), verifier.getEmail());

        assertEquals(ClaimStatus.VERIFIED_TRUE, claim.getStatus());
        assertEquals(2, claim.getVerificationRecords().size());
        VerificationRecord correction = claim.getVerificationRecords().get(1);
        assertEquals(previous, correction.getSupersedes());
        assertEquals(52, source.getReliabilityScore());
    }

    @Test
    void onlyAssignedVerifierOrAdminCanIssueVerdict() {
        User assignedVerifier = user(3L, "assigned@example.invalid", Role.VERIFIER);
        User otherVerifier = user(4L, "other@example.invalid", Role.VERIFIER);
        Claim claim = claim(22L, assignedVerifier);
        when(userRepository.findByEmail(otherVerifier.getEmail())).thenReturn(Optional.of(otherVerifier));
        when(claimRepository.findById(22L)).thenReturn(Optional.of(claim));

        assertThrows(org.springframework.security.access.AccessDeniedException.class, () -> claimService.issueVerdict(22L,
                verdict(ClaimStatus.FALSE, List.of()), otherVerifier.getEmail()));
    }

    private Claim claim(Long id, User verifier) {
        Claim claim = new Claim(); claim.setId(id); claim.setStatus(ClaimStatus.UNDER_REVIEW); claim.setAssignedVerifier(verifier);
        claim.setText("A fictional claim with enough characters for verification.");
        return claim;
    }

    private ClaimVerdictRequest verdict(ClaimStatus status, List<Long> sourceIds) {
        return new ClaimVerdictRequest(status,
                "This explanation is longer than fifty characters and documents the fictional evidence review.",
                VerificationLevel.EXPERT, sourceIds);
    }

    private User user(Long id, String email, Role role) {
        User user = new User("Fictional user", email, "encoded", role); user.setId(id); return user;
    }
}
