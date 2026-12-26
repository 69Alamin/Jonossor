package com.example.Jonossor.service;

import com.example.Jonossor.dto.ClaimCreateRequest;
import com.example.Jonossor.dto.ClaimResponse;
import com.example.Jonossor.dto.ClaimVerdictRequest;
import com.example.Jonossor.dto.EvidenceResponse;
import com.example.Jonossor.dto.LinkEvidenceRequest;
import com.example.Jonossor.dto.PageResponse;
import com.example.Jonossor.exception.InvalidOperationException;
import com.example.Jonossor.exception.InvalidVerdictException;
import com.example.Jonossor.exception.RateLimitExceededException;
import com.example.Jonossor.exception.ResourceNotFoundException;
import com.example.Jonossor.mapper.ClaimMapper;
import com.example.Jonossor.model.Claim;
import com.example.Jonossor.model.ClaimSource;
import com.example.Jonossor.model.Evidence;
import com.example.Jonossor.model.FileEvidence;
import com.example.Jonossor.model.Issue;
import com.example.Jonossor.model.LinkEvidence;
import com.example.Jonossor.model.Source;
import com.example.Jonossor.model.User;
import com.example.Jonossor.model.VerificationRecord;
import com.example.Jonossor.model.enums.ClaimStatus;
import com.example.Jonossor.model.enums.IssueStatus;
import com.example.Jonossor.model.enums.Role;
import com.example.Jonossor.repository.ClaimRepository;
import com.example.Jonossor.repository.ClaimSourceRepository;
import com.example.Jonossor.repository.EvidenceRepository;
import com.example.Jonossor.repository.IssueRepository;
import com.example.Jonossor.repository.SourceRepository;
import com.example.Jonossor.repository.UserRepository;
import com.example.Jonossor.repository.VerificationRecordRepository;
import java.net.URI;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ClaimService {
    private static final int DAILY_CLAIM_LIMIT = 10;
    private final ClaimRepository claimRepository;
    private final ClaimSourceRepository claimSourceRepository;
    private final EvidenceRepository evidenceRepository;
    private final VerificationRecordRepository verificationRecordRepository;
    private final SourceRepository sourceRepository;
    private final IssueRepository issueRepository;
    private final UserRepository userRepository;
    private final ClaimMapper claimMapper;
    private final FileStorageService fileStorageService;
    private final ReliabilityScoringStrategy scoringStrategy;

    public ClaimService(ClaimRepository claimRepository, ClaimSourceRepository claimSourceRepository,
                        EvidenceRepository evidenceRepository, VerificationRecordRepository verificationRecordRepository,
                        SourceRepository sourceRepository, IssueRepository issueRepository, UserRepository userRepository,
                        ClaimMapper claimMapper, FileStorageService fileStorageService,
                        ReliabilityScoringStrategy scoringStrategy) {
        this.claimRepository = claimRepository;
        this.claimSourceRepository = claimSourceRepository;
        this.evidenceRepository = evidenceRepository;
        this.verificationRecordRepository = verificationRecordRepository;
        this.sourceRepository = sourceRepository;
        this.issueRepository = issueRepository;
        this.userRepository = userRepository;
        this.claimMapper = claimMapper;
        this.fileStorageService = fileStorageService;
        this.scoringStrategy = scoringStrategy;
    }

    @Transactional
    public ClaimResponse create(ClaimCreateRequest request, String email) {
        User citizen = userRepository.findByEmailForUpdate(email.trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new ResourceNotFoundException("Account not found."));
        if (citizen.getRole() != Role.CITIZEN) throw new AccessDeniedException("Only citizens can submit claims.");
        if (claimRepository.countBySubmittedBy_IdAndCreatedAtAfter(citizen.getId(), LocalDateTime.now().minusHours(24)) >= DAILY_CLAIM_LIMIT)
            throw new RateLimitExceededException("You may submit up to 10 claims in 24 hours.");
        if (request.text().trim().length() < 20 || request.text().trim().length() > 2000)
            throw new InvalidOperationException("Claim text must contain 20 to 2000 characters.");
        validateHttpUrlOptional(request.originalUrl(), "Original URL");
        Claim claim = new Claim();
        claim.setText(request.text().trim());
        claim.setOriginalUrl(blankToNull(request.originalUrl()));
        claim.setSubmittedBy(citizen);
        if (request.issueId() != null) claim.setIssue(findIssue(request.issueId()));
        Claim saved = claimRepository.save(claim);
        return claimMapper.toResponse(saved, false);
    }

    @Transactional(readOnly = true)
    public PageResponse<ClaimResponse> search(ClaimStatus status, String keyword, Long issueId, int page, int size, String email) {
        checkPage(page, size);
        boolean privileged = hasVerifierAccess(email);
        Page<Claim> result = claimRepository.search(status, blankToNull(keyword), issueId, privileged,
                IssueStatus.PENDING_APPROVAL, IssueStatus.REJECTED,
                PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt")));
        return pageResponse(result, privileged);
    }

    @Transactional(readOnly = true)
    public ClaimResponse get(Long id, String email) {
        Claim claim = findClaim(id);
        boolean privileged = hasVerifierAccess(email);
        if (!privileged && !claim.isPubliclyVisible()) throw new ResourceNotFoundException("Claim not found.");
        return claimMapper.toResponse(claim, privileged);
    }

    @Transactional(readOnly = true)
    public PageResponse<ClaimResponse> verifierClaims(boolean mine, int page, int size, String email) {
        checkPage(page, size);
        User verifier = requireVerifierOrAdmin(email);
        List<Claim> claims = mine
                ? claimRepository.findByAssignedVerifier_IdOrderByUpdatedAtDesc(verifier.getId())
                : claimRepository.findByStatusInOrderByCreatedAtDesc(List.of(ClaimStatus.UNVERIFIED, ClaimStatus.UNDER_REVIEW));
        Page<Claim> result = new PageImpl<>(claims.stream().skip((long) page * size).limit(size).toList(),
                PageRequest.of(page, size), claims.size());
        return pageResponse(result, true);
    }

    @Transactional
    public ClaimResponse take(Long id, String email) {
        User verifier = requireVerifierOrAdmin(email);
        Claim claim = findClaim(id);
        claim.assign(verifier);
        return claimMapper.toResponse(claimRepository.save(claim), true);
    }

    @Transactional
    public ClaimResponse release(Long id, String email) {
        User actor = requireVerifierOrAdmin(email);
        Claim claim = findClaim(id);
        requireAssignedVerifierOrAdmin(claim, actor);
        claim.release();
        return claimMapper.toResponse(claimRepository.save(claim), true);
    }

    @Transactional
    public ClaimResponse reopen(Long id, String email) {
        User actor = requireVerifierOrAdmin(email);
        Claim claim = findClaim(id);
        requireAssignedVerifierOrAdmin(claim, actor);
        if (claim.getStatus() == ClaimStatus.UNVERIFIED || claim.getStatus() == ClaimStatus.UNDER_REVIEW)
            throw new InvalidOperationException("Only a final verdict can be re-opened.");
        VerificationRecord prior = latestRecord(claim).orElseThrow(() -> new InvalidOperationException("A final claim has no verification record to correct."));
        VerificationRecord correction = new VerificationRecord();
        correction.setVerdict(prior.getVerdict());
        correction.setExplanation("SYSTEM_REOPEN_CORRECTION");
        correction.setVerifier(actor);
        correction.setLevel(prior.getLevel());
        correction.setSupersedes(prior);
        claim.addVerificationRecord(correction);
        claim.reopen(actor);
        return claimMapper.toResponse(claimRepository.save(claim), true);
    }

    @Transactional
    public ClaimResponse issueVerdict(Long id, ClaimVerdictRequest request, String email) {
        User actor = requireVerifierOrAdmin(email);
        Claim claim = findClaim(id);
        requireAssignedVerifierOrAdmin(claim, actor);
        if (claim.getStatus() != ClaimStatus.UNDER_REVIEW)
            throw new InvalidOperationException("The claim must be under review before issuing a verdict.");
        if (request.verdict() == ClaimStatus.UNVERIFIED || request.verdict() == ClaimStatus.UNDER_REVIEW)
            throw new InvalidVerdictException("Choose a final verdict.");
        if (request.explanation().trim().length() < 50)
            throw new InvalidVerdictException("A verdict explanation must contain at least 50 characters.");

        List<Source> citedSources = resolveSources(request.sourceIds());
        boolean hasApprovedEvidence = claim.getEvidence().stream().anyMatch(Evidence::isApproved);
        boolean hasLinkedSource = !citedSources.isEmpty() || !claim.getSources().isEmpty();
        if (!hasApprovedEvidence && !hasLinkedSource)
            throw new InvalidVerdictException("A verdict requires at least one approved evidence item or one linked source.");

        VerificationRecord record = new VerificationRecord();
        record.setVerdict(request.verdict());
        record.setExplanation(request.explanation().trim());
        record.setVerifier(actor);
        record.setLevel(request.level());
        record.setSupersedes(latestRecord(claim).orElse(null));
        claim.addVerificationRecord(record);
        claim.issueVerdict(request.verdict());
        claim.setLevel(request.level());
        for (Source source : citedSources) linkSource(claim, source, null);
        int adjustment = scoringStrategy.adjustmentFor(request.verdict());
        claim.getSources().stream().map(ClaimSource::getSource).distinct().forEach(source -> source.adjustReliability(adjustment));
        return claimMapper.toResponse(claimRepository.save(claim), true);
    }

    @Transactional
    public EvidenceResponse addLink(Long claimId, LinkEvidenceRequest request, String email) {
        User uploader = findUser(email);
        Claim claim = findClaim(claimId);
        LinkEvidence evidence = new LinkEvidence();
        evidence.setDescription(request.description().trim());
        evidence.setUrl(request.url().trim());
        evidence.setArchiveUrl(blankToNull(request.archiveUrl()));
        evidence.setUploadedBy(uploader);
        evidence.setApproved(uploader.getRole() == Role.VERIFIER || uploader.getRole() == Role.ADMIN);
        evidence.validate();
        claim.addEvidence(evidence);
        claimRepository.save(claim);
        return claimMapper.toResponse(evidence);
    }

    @Transactional
    public EvidenceResponse addFile(Long claimId, String description, MultipartFile upload, String email) {
        if (description == null || description.isBlank()) throw new InvalidOperationException("Evidence description is required.");
        if (description.trim().length() > 2000) throw new InvalidOperationException("Evidence description may not exceed 2000 characters.");
        User uploader = findUser(email);
        Claim claim = findClaim(claimId);
        String storedFileName = fileStorageService.save(upload);
        FileEvidence evidence = new FileEvidence();
        evidence.setStoredFileName(storedFileName);
        evidence.setOriginalFileName(safeOriginalName(upload.getOriginalFilename()));
        evidence.setContentType(upload.getContentType().split(";", 2)[0].trim().toLowerCase(Locale.ROOT));
        evidence.setSizeBytes(upload.getSize());
        evidence.setDescription(description.trim());
        evidence.setUploadedBy(uploader);
        evidence.setApproved(uploader.getRole() == Role.VERIFIER || uploader.getRole() == Role.ADMIN);
        try {
            evidence.validate();
            claim.addEvidence(evidence);
            claimRepository.save(claim);
            return claimMapper.toResponse(evidence);
        } catch (RuntimeException exception) {
            fileStorageService.delete(storedFileName);
            throw exception;
        }
    }

    @Transactional
    public EvidenceResponse approveEvidence(Long id, String email) {
        requireVerifierOrAdmin(email);
        Evidence evidence = findEvidence(id);
        evidence.setApproved(true);
        return claimMapper.toResponse(evidenceRepository.save(evidence));
    }

    @Transactional
    public void deleteEvidence(Long id, String email) {
        requireVerifierOrAdmin(email);
        Evidence evidence = findEvidence(id);
        if (evidence instanceof FileEvidence file) fileStorageService.delete(file.getStoredFileName());
        evidenceRepository.delete(evidence);
    }

    @Transactional(readOnly = true)
    public StoredEvidence loadEvidence(Long id, String email) {
        Evidence evidence = findEvidence(id);
        if (!evidence.isApproved() && !hasVerifierAccess(email)) throw new ResourceNotFoundException("Evidence not found.");
        if (!hasVerifierAccess(email) && !evidence.getClaim().isPubliclyVisible()) throw new ResourceNotFoundException("Evidence not found.");
        if (!(evidence instanceof FileEvidence file)) throw new ResourceNotFoundException("Evidence file was not found.");
        return new StoredEvidence(fileStorageService.load(file.getStoredFileName()), file.getContentType(), safeOriginalName(file.getOriginalFileName()));
    }

    public record StoredEvidence(byte[] bytes, String contentType, String originalFileName) { }

    @Transactional(readOnly = true)
    public Map<String, Long> countByStatus() {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (ClaimStatus status : ClaimStatus.values()) counts.put(status.name(), claimRepository.countByStatus(status));
        return counts;
    }

    private PageResponse<ClaimResponse> pageResponse(Page<Claim> page, boolean includePendingEvidence) {
        return new PageResponse<>(page.getContent().stream().map(claim -> claimMapper.toResponse(claim, includePendingEvidence)).toList(),
                page.getNumber(), page.getSize(), page.getTotalElements(), page.getTotalPages());
    }

    private List<Source> resolveSources(List<Long> ids) {
        if (ids == null || ids.isEmpty()) return List.of();
        List<Source> resolved = new ArrayList<>();
        for (Long id : ids.stream().filter(Objects::nonNull).distinct().toList()) {
            resolved.add(sourceRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Source not found.")));
        }
        return resolved;
    }

    private void linkSource(Claim claim, Source source, String note) {
        if (claimSourceRepository.findByClaim_IdAndSource_Id(claim.getId(), source.getId()).isPresent()) return;
        ClaimSource link = new ClaimSource();
        link.setSource(source);
        link.setNote(note);
        claim.addSource(link);
    }

    private Optional<VerificationRecord> latestRecord(Claim claim) {
        return claim.getVerificationRecords().stream().max(Comparator.comparing(VerificationRecord::getCreatedAt,
                Comparator.nullsFirst(Comparator.naturalOrder())));
    }

    private boolean hasVerifierAccess(String email) {
        if (email == null || email.isBlank()) return false;
        return userRepository.findByEmail(email.trim().toLowerCase(Locale.ROOT))
                .map(user -> user.getRole() == Role.VERIFIER || user.getRole() == Role.ADMIN).orElse(false);
    }

    private User requireVerifierOrAdmin(String email) {
        User user = findUser(email);
        if (user.getRole() != Role.VERIFIER && user.getRole() != Role.ADMIN)
            throw new AccessDeniedException("This action requires a verifier or administrator role.");
        return user;
    }

    private void requireAssignedVerifierOrAdmin(Claim claim, User actor) {
        if (actor.getRole() == Role.ADMIN) return;
        if (claim.getAssignedVerifier() == null || !actor.getId().equals(claim.getAssignedVerifier().getId()))
            throw new AccessDeniedException("Only the assigned verifier or an administrator can change this claim.");
    }

    private User findUser(String email) {
        return userRepository.findByEmail(email.trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new ResourceNotFoundException("Account not found."));
    }

    private Claim findClaim(Long id) { return claimRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Claim not found.")); }
    private Evidence findEvidence(Long id) { return evidenceRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Evidence not found.")); }
    private Issue findIssue(Long id) { return issueRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Issue not found.")); }

    private void validateHttpUrlOptional(String value, String label) {
        if (value == null || value.isBlank()) return;
        validateHttpUrl(value, label);
    }

    private void validateHttpUrl(String value, String label) {
        try {
            URI uri = URI.create(value.trim());
            if (!uri.isAbsolute() || uri.getHost() == null || !("http".equalsIgnoreCase(uri.getScheme()) || "https".equalsIgnoreCase(uri.getScheme())))
                throw new IllegalArgumentException();
        } catch (RuntimeException exception) { throw new InvalidOperationException(label + " must use HTTP or HTTPS."); }
    }

    private String safeOriginalName(String filename) {
        if (filename == null) return "evidence";
        String name = filename.replace('\\', '/');
        name = name.substring(name.lastIndexOf('/') + 1).replaceAll("[\\p{Cntrl}]", "").trim();
        if (name.isEmpty()) return "evidence";
        return name.length() > 255 ? name.substring(name.length() - 255) : name;
    }

    private String blankToNull(String value) { return value == null || value.isBlank() ? null : value.trim(); }
    private void checkPage(int page, int size) {
        if (page < 0 || size < 1 || size > 50) throw new InvalidOperationException("Page must be non-negative and size must be between 1 and 50.");
    }
}
