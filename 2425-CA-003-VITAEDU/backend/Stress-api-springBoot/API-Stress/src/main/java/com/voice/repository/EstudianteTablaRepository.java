package com.voice.repository;

import com.voice.model.EstudianteTabla;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EstudianteTablaRepository extends JpaRepository<EstudianteTabla, Long> {
    
    Optional<EstudianteTabla> findByEmail(String email);
    
    List<EstudianteTabla> findByUniversidadId(Long universidadId);
    
    List<EstudianteTabla> findByAreaId(Long areaId);
    
    boolean existsByEmail(String email);
} 