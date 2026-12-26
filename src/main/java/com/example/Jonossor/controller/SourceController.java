package com.example.Jonossor.controller;

import com.example.Jonossor.dto.SourceCreateRequest;
import com.example.Jonossor.dto.SourceResponse;
import com.example.Jonossor.service.SourceService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sources")
public class SourceController {
    private final SourceService sourceService;
    public SourceController(SourceService sourceService) { this.sourceService = sourceService; }
    @GetMapping public List<SourceResponse> list() { return sourceService.list(); }
    @GetMapping("/{id}") public SourceResponse get(@PathVariable Long id) { return sourceService.get(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public SourceResponse create(@Valid @RequestBody SourceCreateRequest request, @AuthenticationPrincipal UserDetails user) {
        return sourceService.create(request, user.getUsername());
    }
}
