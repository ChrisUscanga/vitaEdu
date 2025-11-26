package com.voice.repository;

import com.voice.model.Area;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface AreaRepository extends JpaRepository<Area, Long> {
    List<Area> findByUniversidadId(Long universidadId);
    Optional<Area> findByNombre(String nombre);
} 