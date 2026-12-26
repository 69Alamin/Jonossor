package com.example.Jonossor.controller;

import com.example.Jonossor.dto.FlagCreateRequest;
import com.example.Jonossor.dto.FlagResolutionRequest;
import com.example.Jonossor.dto.FlagResponse;
import com.example.Jonossor.service.FlagService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class FlagController {
    private final FlagService flagService;
    public FlagController(FlagService flagService) { this.flagService = flagService; }
    @PostMapping("/flags") @ResponseStatus(HttpStatus.CREATED)
    public FlagResponse create(@Valid @RequestBody FlagCreateRequest request, @AuthenticationPrincipal UserDetails user) {
        return flagService.create(request, user.getUsername());
    }
    @GetMapping("/admin/flags") public List<FlagResponse> list() { return flagService.list(); }
    @PutMapping("/admin/flags/{id}/resolve")
    public FlagResponse resolve(@PathVariable Long id, @Valid @RequestBody FlagResolutionRequest request,
                                @AuthenticationPrincipal UserDetails user) {
        return flagService.resolve(id, request, user.getUsername());
    }
}
