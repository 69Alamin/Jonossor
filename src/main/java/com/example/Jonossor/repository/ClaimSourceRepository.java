package com.example.Jonossor.repository;

import com.example.Jonossor.model.ClaimSource;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClaimSourceRepository extends JpaRepository<ClaimSource, Long> {
    Optional<ClaimSource> findByClaim_IdAndSource_Id(Long claimId, Long sourceId);
}
