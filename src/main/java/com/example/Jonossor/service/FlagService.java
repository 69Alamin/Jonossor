package com.example.Jonossor.service;

import com.example.Jonossor.dto.FlagCreateRequest;
import com.example.Jonossor.dto.FlagResolutionRequest;
import com.example.Jonossor.dto.FlagResponse;
import com.example.Jonossor.exception.InvalidOperationException;
import com.example.Jonossor.exception.ResourceNotFoundException;
import com.example.Jonossor.model.Evidence;
import com.example.Jonossor.model.Flag;
import com.example.Jonossor.model.User;
import com.example.Jonossor.model.enums.FlagStatus;
import com.example.Jonossor.model.enums.FlagTargetType;
import com.example.Jonossor.model.enums.Role;
import com.example.Jonossor.repository.ClaimRepository;
import com.example.Jonossor.repository.EvidenceRepository;
import com.example.Jonossor.repository.FlagRepository;
import com.example.Jonossor.repository.IssueRepository;
import com.example.Jonossor.repository.UserRepository;
import java.util.List;
import java.util.Locale;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class FlagService {
    private final FlagRepository flagRepository;
    private final ClaimRepository claimRepository;
    private final IssueRepository issueRepository;
    private final EvidenceRepository evidenceRepository;
    private final UserRepository userRepository;
    public FlagService(FlagRepository flagRepository, ClaimRepository claimRepository, IssueRepository issueRepository,
                       EvidenceRepository evidenceRepository, UserRepository userRepository) {
        this.flagRepository = flagRepository; this.claimRepository = claimRepository; this.issueRepository = issueRepository;
        this.evidenceRepository = evidenceRepository; this.userRepository = userRepository;
    }

    @Transactional
    public FlagResponse create(FlagCreateRequest request, String email) {
        User reporter = findUser(email);
        ensureTargetExists(request.targetType(), request.targetId());
        Flag flag = new Flag();
        flag.setTargetType(request.targetType()); flag.setTargetId(request.targetId());
        flag.setReason(request.reason().trim()); flag.setReporter(reporter); flag.setStatus(FlagStatus.OPEN);
        return toResponse(flagRepository.save(flag));
    }

    @Transactional(readOnly = true)
    public List<FlagResponse> list() { return flagRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toResponse).toList(); }

    @Transactional
    public FlagResponse resolve(Long id, FlagResolutionRequest request, String email) {
        User admin = findUser(email);
        if (admin.getRole() != Role.ADMIN) throw new AccessDeniedException("This action requires the administrator role.");
        if (request.status() != FlagStatus.RESOLVED && request.status() != FlagStatus.DISMISSED)
            throw new InvalidOperationException("A flag can only be resolved or dismissed.");
        Flag flag = flagRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Flag not found."));
        if (flag.getStatus() != FlagStatus.OPEN) throw new InvalidOperationException("Only open flags can be moderated.");
        flag.setStatus(request.status()); flag.setResolutionNote(request.resolutionNote().trim());
        return toResponse(flagRepository.save(flag));
    }

    private void ensureTargetExists(FlagTargetType type, Long id) {
        boolean exists = switch (type) {
            case CLAIM -> claimRepository.existsById(id);
            case ISSUE -> issueRepository.existsById(id);
            case EVIDENCE -> evidenceRepository.existsById(id);
        };
        if (!exists) throw new ResourceNotFoundException("Flag target not found.");
    }

    private FlagResponse toResponse(Flag flag) {
        Long relatedClaimId = switch (flag.getTargetType()) {
            case CLAIM -> flag.getTargetId();
            case EVIDENCE -> evidenceRepository.findById(flag.getTargetId()).map(Evidence::getClaim).map(claim -> claim.getId()).orElse(null);
            case ISSUE -> null;
        };
        return new FlagResponse(flag.getId(), flag.getTargetType(), flag.getTargetId(), relatedClaimId, flag.getReason(),
                flag.getReporter() == null ? null : flag.getReporter().getName(), flag.getStatus(),
                flag.getCreatedAt(), flag.getResolutionNote());
    }
    private User findUser(String email) {
        return userRepository.findByEmail(email.trim().toLowerCase(Locale.ROOT)).orElseThrow(() -> new ResourceNotFoundException("Account not found."));
    }
}
