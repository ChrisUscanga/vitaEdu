package com.voice.repository;

import com.voice.model.Universidad;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UniversidadRepository extends JpaRepository<Universidad, Long> {
    Optional<Universidad> findByNombre(String nombre);
} 