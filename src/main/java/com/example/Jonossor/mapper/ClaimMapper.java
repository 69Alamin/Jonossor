package com.example.Jonossor.mapper;

import com.example.Jonossor.dto.ClaimResponse;
import com.example.Jonossor.dto.ClaimSourceResponse;
import com.example.Jonossor.dto.EvidenceResponse;
import com.example.Jonossor.dto.SourceResponse;
import com.example.Jonossor.dto.VerificationRecordResponse;
import com.example.Jonossor.model.Claim;
import com.example.Jonossor.model.ClaimSource;
import com.example.Jonossor.model.Evidence;
import com.example.Jonossor.model.FileEvidence;
import com.example.Jonossor.model.LinkEvidence;
import com.example.Jonossor.model.Source;
import com.example.Jonossor.model.VerificationRecord;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class ClaimMapper {
    public ClaimResponse toResponse(Claim claim, boolean includePendingEvidence) {
        List<EvidenceResponse> evidence = claim.getEvidence().stream()
                .filter(item -> includePendingEvidence || item.isApproved())
                .map(this::toResponse).toList();
        List<ClaimSourceResponse> sources = claim.getSources().stream()
                .map(this::toClaimSourceResponse).toList();
        List<VerificationRecordResponse> history = claim.getVerificationRecords().stream()
                .map(this::toRecordResponse).toList();
        return new ClaimResponse(claim.getId(), claim.getText(), claim.getOriginalUrl(), claim.getStatus(),
                claim.getLevel(), claim.getIssue() == null ? null : claim.getIssue().getId(),
                claim.getSubmittedBy() == null ? null : claim.getSubmittedBy().getName(),
                claim.getAssignedVerifier() == null ? null : claim.getAssignedVerifier().getName(),
                claim.getCreatedAt(), claim.getUpdatedAt(), evidence, sources, history);
    }

    public SourceResponse toResponse(Source source) {
        return new SourceResponse(source.getId(), source.getName(), source.getUrl(), source.getType(), source.getReliabilityScore());
    }

    public EvidenceResponse toResponse(Evidence item) {
        if (item instanceof FileEvidence file) {
            return new EvidenceResponse(file.getId(), file.getDisplayType(), file.getDisplayDescription(), file.getDescription(),
                    file.isApproved(), file.getCreatedAt(), file.getOriginalFileName(), file.getContentType(),
                    file.getSizeBytes(), null, null, "/api/evidence/" + file.getId() + "/file");
        }
        if (item instanceof LinkEvidence link) {
            return new EvidenceResponse(link.getId(), link.getDisplayType(), link.getDisplayDescription(), link.getDescription(),
                    link.isApproved(), link.getCreatedAt(), null, null, null, link.getUrl(), link.getArchiveUrl(), null);
        }
        return new EvidenceResponse(item.getId(), item.getDisplayType(), item.getDisplayDescription(), item.getDescription(),
                item.isApproved(), item.getCreatedAt(), null, null, null, null, null, null);
    }

    private ClaimSourceResponse toClaimSourceResponse(ClaimSource link) {
        Source source = link.getSource();
        return new ClaimSourceResponse(source.getId(), source.getName(), source.getUrl(), source.getType(),
                source.getReliabilityScore(), link.getNote());
    }

    private VerificationRecordResponse toRecordResponse(VerificationRecord record) {
        return new VerificationRecordResponse(record.getId(), record.getVerdict(), record.getExplanation(),
                record.getVerifier() == null ? null : record.getVerifier().getName(), record.getLevel(),
                record.getCreatedAt(), record.getSupersedes() == null ? null : record.getSupersedes().getId());
    }
}
