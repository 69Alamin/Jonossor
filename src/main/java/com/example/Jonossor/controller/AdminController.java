package com.example.Jonossor.controller;

import com.example.Jonossor.dto.AdminStatsResponse;
import com.example.Jonossor.dto.IssueResponse;
import com.example.Jonossor.dto.RejectIssueRequest;
import com.example.Jonossor.dto.StatusUpdateRequest;
import com.example.Jonossor.service.IssueService;
import com.example.Jonossor.service.ClaimService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final IssueService issueService;
    private final ClaimService claimService;

    public AdminController(IssueService issueService, ClaimService claimService) { this.issueService = issueService; this.claimService = claimService; }

    @GetMapping("/issues/pending")
    public List<IssueResponse> pendingIssues() { return issueService.pendingIssues(); }

    @PutMapping("/issues/{id}/approve")
    public IssueResponse approve(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        return issueService.approve(id, userDetails.getUsername());
    }

    @PutMapping("/issues/{id}/reject")
    public IssueResponse reject(@PathVariable Long id, @Valid @RequestBody RejectIssueRequest request,
                                @AuthenticationPrincipal UserDetails userDetails) {
        return issueService.reject(id, request.getReason(), userDetails.getUsername());
    }

    @PutMapping("/issues/{id}/status")
    public IssueResponse updateStatus(@PathVariable Long id, @Valid @RequestBody StatusUpdateRequest request,
                                      @AuthenticationPrincipal UserDetails userDetails) {
        return issueService.updateStatus(id, request.getStatus(), request.getNote(), userDetails.getUsername());
    }

    @GetMapping("/stats")
    public AdminStatsResponse stats() {
        AdminStatsResponse stats = issueService.stats();
        stats.setClaimCountsByStatus(claimService.countByStatus());
        return stats;
    }
}
