package com.example.Jonossor.controller;

import com.example.Jonossor.service.ClaimService;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/evidence")
public class EvidenceController {
    private final ClaimService claimService;
    public EvidenceController(ClaimService claimService) { this.claimService = claimService; }
    @GetMapping("/{id}/file")
    public ResponseEntity<byte[]> file(@PathVariable Long id, @AuthenticationPrincipal UserDetails user) {
        ClaimService.StoredEvidence stored = claimService.loadEvidence(id, user == null ? null : user.getUsername());
        MediaType type = MediaType.parseMediaType(stored.contentType());
        return ResponseEntity.ok().contentType(type)
                .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.inline().filename(stored.originalFileName()).build().toString())
                .body(stored.bytes());
    }
}
