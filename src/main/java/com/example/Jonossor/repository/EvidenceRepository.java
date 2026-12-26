package com.example.Jonossor.repository;

import com.example.Jonossor.model.Evidence;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EvidenceRepository extends JpaRepository<Evidence, Long> {
    List<Evidence> findByClaim_IdOrderByCreatedAtAsc(Long claimId);
}
