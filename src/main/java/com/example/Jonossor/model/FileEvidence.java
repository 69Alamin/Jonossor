package com.example.Jonossor.model;

import com.example.Jonossor.exception.InvalidOperationException;
import jakarta.persistence.Column;
import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("FILE")
public class FileEvidence extends Evidence {
    @Column(length = 100)
    private String storedFileName;
    @Column(length = 255)
    private String originalFileName;
    @Column(length = 100)
    private String contentType;
    private long sizeBytes;

    @Override public String getDisplayType() { return "FILE"; }
    @Override public void validate() {
        if (storedFileName == null || !storedFileName.matches("[0-9a-fA-F-]{36}\\.(jpg|jpeg|png|pdf)"))
            throw new InvalidOperationException("Stored file name is invalid.");
        if (sizeBytes < 1 || sizeBytes > 5L * 1024 * 1024) throw new InvalidOperationException("File size must be between 1 byte and 5 MB.");
    }
    @Override public String getDisplayDescription() { return "File evidence: " + originalFileName + " — " + getDescription(); }

    public String getStoredFileName() { return storedFileName; }
    public void setStoredFileName(String storedFileName) { this.storedFileName = storedFileName; }
    public String getOriginalFileName() { return originalFileName; }
    public void setOriginalFileName(String originalFileName) { this.originalFileName = originalFileName; }
    public String getContentType() { return contentType; }
    public void setContentType(String contentType) { this.contentType = contentType; }
    public long getSizeBytes() { return sizeBytes; }
    public void setSizeBytes(long sizeBytes) { this.sizeBytes = sizeBytes; }
}
