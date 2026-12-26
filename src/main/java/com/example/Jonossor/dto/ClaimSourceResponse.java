package com.example.Jonossor.dto;

import com.example.Jonossor.model.enums.SourceType;

public record ClaimSourceResponse(Long id, String name, String url, SourceType type,
                                  int reliabilityScore, String note) { }
