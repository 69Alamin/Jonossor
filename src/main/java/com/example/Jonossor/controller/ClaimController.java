package com.example.Jonossor.controller;

import com.example.Jonossor.dto.ClaimCreateRequest;
import com.example.Jonossor.dto.ClaimResponse;
import com.example.Jonossor.dto.LinkEvidenceRequest;
import com.example.Jonossor.dto.PageResponse;
import com.example.Jonossor.model.enums.ClaimStatus;
import com.example.Jonossor.service.ClaimService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/claims")
public class ClaimController {
    private final ClaimService claimService;
    public ClaimController(ClaimService claimService) { this.claimService = claimService; }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public ClaimResponse create(@Valid @RequestBody ClaimCreateRequest request, @AuthenticationPrincipal UserDetails user) {
        return claimService.create(request, user.getUsername());
    }

    @GetMapping
    public PageResponse<ClaimResponse> search(@RequestParam(required = false) ClaimStatus status,
                                               @RequestParam(required = false) String keyword,
                                               @RequestParam(required = false) Long issueId,
                                               @RequestParam(defaultValue = "0") int page,
                                               @RequestParam(defaultValue = "10") int size,
                                               @AuthenticationPrincipal UserDetails user) {
        return claimService.search(status, keyword, issueId, page, size, user == null ? null : user.getUsername());
    }

    @GetMapping("/{id}")
    public ClaimResponse get(@PathVariable Long id, @AuthenticationPrincipal UserDetails user) {
        return claimService.get(id, user == null ? null : user.getUsername());
    }

    @PostMapping("/{id}/evidence/link") @ResponseStatus(HttpStatus.CREATED)
    public com.example.Jonossor.dto.EvidenceResponse addLink(@PathVariable Long id, @Valid @RequestBody LinkEvidenceRequest request,
                                                             @AuthenticationPrincipal UserDetails user) {
        return claimService.addLink(id, request, user.getUsername());
    }

    @PostMapping(value = "/{id}/evidence/file", consumes = "multipart/form-data")
    @ResponseStatus(HttpStatus.CREATED)
    public com.example.Jonossor.dto.EvidenceResponse addFile(@PathVariable Long id,
            @RequestParam("description") String description, @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal UserDetails user) {
        return claimService.addFile(id, description, file, user.getUsername());
    }
}
