package com.example.Jonossor.repository;

import com.example.Jonossor.model.Claim;
import com.example.Jonossor.model.enums.ClaimStatus;
import com.example.Jonossor.model.enums.IssueStatus;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ClaimRepository extends JpaRepository<Claim, Long> {
    boolean existsByText(String text);
    java.util.Optional<Claim> findByText(String text);
    long countBySubmittedBy_IdAndCreatedAtAfter(Long userId, LocalDateTime after);
    long countByStatus(ClaimStatus status);
    List<Claim> findByStatusInOrderByCreatedAtDesc(Collection<ClaimStatus> statuses);
    List<Claim> findByAssignedVerifier_IdOrderByUpdatedAtDesc(Long verifierId);

    @Query("select c from Claim c where (:status is null or c.status = :status) " +
            "and (:issueId is null or c.issue.id = :issueId) " +
            "and (:keyword is null or lower(c.text) like lower(concat('%', :keyword, '%'))) " +
            "and (:includePrivate = true or c.issue is null or (c.issue.status <> :pending and c.issue.status <> :rejected))")
    Page<Claim> search(@Param("status") ClaimStatus status, @Param("keyword") String keyword,
                       @Param("issueId") Long issueId, @Param("includePrivate") boolean includePrivate,
                       @Param("pending") IssueStatus pending, @Param("rejected") IssueStatus rejected,
                       Pageable pageable);
}
