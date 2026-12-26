package com.example.Jonossor.repository;

import com.example.Jonossor.model.Flag;
import com.example.Jonossor.model.enums.FlagStatus;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FlagRepository extends JpaRepository<Flag, Long> {
    List<Flag> findByStatusOrderByCreatedAtDesc(FlagStatus status);
    List<Flag> findAllByOrderByCreatedAtDesc();
}
