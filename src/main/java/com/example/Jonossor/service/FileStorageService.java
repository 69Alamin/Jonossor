package com.example.Jonossor.service;

import com.example.Jonossor.exception.InvalidOperationException;
import com.example.Jonossor.exception.ResourceNotFoundException;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/** Stores generated file names outside the static web root. Original names are metadata only. */
@Service
public class FileStorageService {
    private static final long MAX_BYTES = 5L * 1024 * 1024;
    private final Path storageRoot;

    public FileStorageService(@Value("${app.evidence.storage-dir:./data/evidence}") String storageDirectory) {
        this.storageRoot = Path.of(storageDirectory).toAbsolutePath().normalize();
    }

    public String save(MultipartFile upload) {
        if (upload == null || upload.isEmpty()) throw new InvalidOperationException("Choose a non-empty evidence file.");
        if (upload.getSize() > MAX_BYTES) throw new InvalidOperationException("Evidence files may not exceed 5 MB.");
        String original = upload.getOriginalFilename();
        String extension = extensionOf(original);
        String expectedType = switch (extension) {
            case "jpg", "jpeg" -> "image/jpeg";
            case "png" -> "image/png";
            case "pdf" -> "application/pdf";
            default -> throw new InvalidOperationException("Only JPG, JPEG, PNG, and PDF files are accepted.");
        };
        String contentType = upload.getContentType() == null ? "" : upload.getContentType().split(";", 2)[0].trim().toLowerCase(Locale.ROOT);
        if (!expectedType.equals(contentType)) throw new InvalidOperationException("File extension and content type must both match an accepted file type.");

        String storedName = UUID.randomUUID() + "." + extension;
        Path target = resolveStoredName(storedName);
        try {
            Files.createDirectories(storageRoot);
            Files.copy(upload.getInputStream(), target);
            return storedName;
        } catch (IOException exception) {
            throw new InvalidOperationException("The evidence file could not be stored.");
        }
    }

    public byte[] load(String storedFileName) {
        Path path = resolveStoredName(storedFileName);
        try {
            if (!Files.isRegularFile(path)) throw new ResourceNotFoundException("Evidence file was not found.");
            return Files.readAllBytes(path);
        } catch (IOException exception) {
            throw new ResourceNotFoundException("Evidence file was not found.");
        }
    }

    public void delete(String storedFileName) {
        Path path = resolveStoredName(storedFileName);
        try { Files.deleteIfExists(path); }
        catch (IOException exception) { throw new InvalidOperationException("The evidence file could not be deleted."); }
    }

    private Path resolveStoredName(String storedFileName) {
        if (storedFileName == null || !storedFileName.matches("[0-9a-fA-F-]{36}\\.(jpg|jpeg|png|pdf)"))
            throw new InvalidOperationException("Stored evidence path is invalid.");
        Path resolved = storageRoot.resolve(storedFileName).normalize();
        if (!resolved.startsWith(storageRoot) || resolved.equals(storageRoot))
            throw new InvalidOperationException("Stored evidence path is invalid.");
        return resolved;
    }

    private String extensionOf(String original) {
        if (original == null || original.isBlank()) throw new InvalidOperationException("The uploaded file needs a name.");
        String simpleName = original.replace('\\', '/');
        simpleName = simpleName.substring(simpleName.lastIndexOf('/') + 1).trim();
        int dot = simpleName.lastIndexOf('.');
        if (dot <= 0 || dot == simpleName.length() - 1) throw new InvalidOperationException("The file extension is not allowed.");
        return simpleName.substring(dot + 1).toLowerCase(Locale.ROOT);
    }
}
