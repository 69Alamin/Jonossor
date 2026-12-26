package com.example.Jonossor.model;

import com.example.Jonossor.model.enums.SourceType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(name = "sources")
public class Source {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 200)
    private String name;
    @Column(nullable = false, length = 2048)
    private String url;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 24)
    private SourceType type;
    @Column(nullable = false)
    private int reliabilityScore = 50;

    @PrePersist protected void onCreate() { if (reliabilityScore < 0 || reliabilityScore > 100) reliabilityScore = 50; }
    public void adjustReliability(int delta) { reliabilityScore = Math.max(0, Math.min(100, reliabilityScore + delta)); }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    public SourceType getType() { return type; }
    public void setType(SourceType type) { this.type = type; }
    public int getReliabilityScore() { return reliabilityScore; }
    public void setReliabilityScore(int reliabilityScore) { this.reliabilityScore = reliabilityScore; }
}
