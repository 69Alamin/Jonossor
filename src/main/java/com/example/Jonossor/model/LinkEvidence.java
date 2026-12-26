package com.example.Jonossor.model;

import com.example.Jonossor.exception.InvalidOperationException;
import jakarta.persistence.Column;
import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import java.net.URI;

@Entity
@DiscriminatorValue("LINK")
public class LinkEvidence extends Evidence {
    @Column(length = 2048)
    private String url;
    @Column(length = 2048)
    private String archiveUrl;

    @Override public String getDisplayType() { return "LINK"; }
    @Override public void validate() {
        validateHttpUrl(url, "Evidence URL");
        if (archiveUrl != null && !archiveUrl.isBlank()) validateHttpUrl(archiveUrl, "Archive URL");
    }
    private void validateHttpUrl(String value, String label) {
        try {
            URI uri = URI.create(value);
            if (!uri.isAbsolute() || uri.getHost() == null || !("http".equalsIgnoreCase(uri.getScheme()) || "https".equalsIgnoreCase(uri.getScheme())))
                throw new IllegalArgumentException();
        } catch (RuntimeException exception) { throw new InvalidOperationException(label + " must use HTTP or HTTPS."); }
    }
    @Override public String getDisplayDescription() { return "Linked evidence: " + url + " — " + getDescription(); }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    public String getArchiveUrl() { return archiveUrl; }
    public void setArchiveUrl(String archiveUrl) { this.archiveUrl = archiveUrl; }
}
