package com.voice.repository;

import com.voice.model.Recomendacion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecomendacionRepository extends JpaRepository<Recomendacion, Long> {
    
    List<Recomendacion> findByUniversidadId(Long universidadId);
    
    List<Recomendacion> findByColaboradorId(Long colaboradorId);
    
    List<Recomendacion> findByAreaId(Long areaId);
    
    List<Recomendacion> findByEstado(String estado);
    
    @Query("SELECT r FROM Recomendacion r WHERE r.universidad.id = :universidadId AND r.estado = :estado")
    List<Recomendacion> findByUniversidadIdAndEstado(@Param("universidadId") Long universidadId, @Param("estado") String estado);
} 