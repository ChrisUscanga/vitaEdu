package com.voice.repository;

import com.voice.model.ResultadoEstudiante;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface ResultadoEstudianteRepository extends JpaRepository<ResultadoEstudiante, Long> {
    
    List<ResultadoEstudiante> findByEstudianteId(Long estudianteId);
    
    Optional<ResultadoEstudiante> findByEstudianteIdAndFecha(Long estudianteId, LocalDate fecha);
    
    @Query("SELECT r FROM ResultadoEstudiante r WHERE r.estudiante.id = :estudianteId AND r.fecha BETWEEN :fechaInicio AND :fechaFin")
    List<ResultadoEstudiante> findByEstudianteIdAndFechaBetween(
        @Param("estudianteId") Long estudianteId, 
        @Param("fechaInicio") LocalDate fechaInicio, 
        @Param("fechaFin") LocalDate fechaFin
    );
} 