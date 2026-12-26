package com.example.Jonossor.service;

import com.example.Jonossor.dto.SourceCreateRequest;
import com.example.Jonossor.dto.SourceResponse;
import com.example.Jonossor.exception.InvalidOperationException;
import com.example.Jonossor.exception.ResourceNotFoundException;
import com.example.Jonossor.mapper.ClaimMapper;
import com.example.Jonossor.model.LinkEvidence;
import com.example.Jonossor.model.Source;
import com.example.Jonossor.model.User;
import com.example.Jonossor.model.enums.Role;
import com.example.Jonossor.repository.SourceRepository;
import com.example.Jonossor.repository.UserRepository;
import java.util.List;
import java.util.Locale;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SourceService {
    private final SourceRepository sourceRepository;
    private final UserRepository userRepository;
    private final ClaimMapper mapper;
    public SourceService(SourceRepository sourceRepository, UserRepository userRepository, ClaimMapper mapper) {
        this.sourceRepository = sourceRepository; this.userRepository = userRepository; this.mapper = mapper;
    }
    @Transactional(readOnly = true)
    public List<SourceResponse> list() { return sourceRepository.findAllByOrderByNameAsc().stream().map(mapper::toResponse).toList(); }
    @Transactional(readOnly = true)
    public SourceResponse get(Long id) { return mapper.toResponse(sourceRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Source not found."))); }
    @Transactional
    public SourceResponse create(SourceCreateRequest request, String email) {
        User actor = userRepository.findByEmail(email.trim().toLowerCase(Locale.ROOT)).orElseThrow(() -> new ResourceNotFoundException("Account not found."));
        if (actor.getRole() != Role.VERIFIER && actor.getRole() != Role.ADMIN) throw new AccessDeniedException("Only verifiers or administrators can create sources.");
        LinkEvidence validator = new LinkEvidence();
        validator.setUrl(request.url());
        validator.setDescription("source URL validation");
        validator.validate();
        Source source = new Source();
        source.setName(request.name().trim());
        source.setUrl(request.url().trim());
        source.setType(request.type());
        source.setReliabilityScore(50);
        return mapper.toResponse(sourceRepository.save(source));
    }
}
