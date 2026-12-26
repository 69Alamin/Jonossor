package com.example.Jonossor.repository;

import com.example.Jonossor.model.Source;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SourceRepository extends JpaRepository<Source, Long> {
    List<Source> findAllByOrderByNameAsc();
    boolean existsByName(String name);
}
