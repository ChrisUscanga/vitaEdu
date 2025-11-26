package com.voice.repository;

import com.voice.model.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {
    List<Estudiante> findByUniversidadId(Long universidadId);
    List<Estudiante> findByAreaId(Long areaId);
    boolean existsByEmail(String email);
    java.util.Optional<Estudiante> findByEmail(String email);
} 