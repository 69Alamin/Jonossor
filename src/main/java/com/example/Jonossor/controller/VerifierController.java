package com.example.Jonossor.controller;

import com.example.Jonossor.dto.ClaimResponse;
import com.example.Jonossor.dto.ClaimVerdictRequest;
import com.example.Jonossor.dto.EvidenceResponse;
import com.example.Jonossor.dto.PageResponse;
import com.example.Jonossor.service.ClaimService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/verifier")
public class VerifierController {
    private final ClaimService claimService;
    public VerifierController(ClaimService claimService) { this.claimService = claimService; }

    @GetMapping("/claims")
    public PageResponse<ClaimResponse> claims(@RequestParam(defaultValue = "open") String view,
                                               @RequestParam(defaultValue = "0") int page,
                                               @RequestParam(defaultValue = "20") int size,
                                               @AuthenticationPrincipal UserDetails user) {
        if (!view.equals("open") && !view.equals("mine")) throw new com.example.Jonossor.exception.InvalidOperationException("View must be open or mine.");
        return claimService.verifierClaims(view.equals("mine"), page, size, user.getUsername());
    }

    @PutMapping("/claims/{id}/take")
    public ClaimResponse take(@PathVariable Long id, @AuthenticationPrincipal UserDetails user) {
        return claimService.take(id, user.getUsername());
    }
    @PutMapping("/claims/{id}/release")
    public ClaimResponse release(@PathVariable Long id, @AuthenticationPrincipal UserDetails user) {
        return claimService.release(id, user.getUsername());
    }
    @PutMapping("/claims/{id}/reopen")
    public ClaimResponse reopen(@PathVariable Long id, @AuthenticationPrincipal UserDetails user) {
        return claimService.reopen(id, user.getUsername());
    }
    @PostMapping("/claims/{id}/verdict")
    public ClaimResponse verdict(@PathVariable Long id, @Valid @RequestBody ClaimVerdictRequest request,
                                 @AuthenticationPrincipal UserDetails user) {
        return claimService.issueVerdict(id, request, user.getUsername());
    }
    @PutMapping("/evidence/{id}/approve")
    public EvidenceResponse approve(@PathVariable Long id, @AuthenticationPrincipal UserDetails user) {
        return claimService.approveEvidence(id, user.getUsername());
    }
    @DeleteMapping("/evidence/{id}")
    public void delete(@PathVariable Long id, @AuthenticationPrincipal UserDetails user) {
        claimService.deleteEvidence(id, user.getUsername());
    }
}
