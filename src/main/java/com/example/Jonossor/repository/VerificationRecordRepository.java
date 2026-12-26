package com.example.Jonossor.repository;

import com.example.Jonossor.model.VerificationRecord;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VerificationRecordRepository extends JpaRepository<VerificationRecord, Long> {
    List<VerificationRecord> findByClaim_IdOrderByCreatedAtAsc(Long claimId);
}
