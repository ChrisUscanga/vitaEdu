package com.voice.repository;

import com.voice.model.Test;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TestRepository extends JpaRepository<Test, Long> {
    
    List<Test> findByUniversidadId(Long universidadId);
    
    List<Test> findByColaboradorId(Long colaboradorId);
    
    List<Test> findByArea(String area);
    
    List<Test> findByEstado(String estado);
    
    @Query("SELECT t FROM Test t WHERE t.area = :area AND t.estado = :estado")
    List<Test> findByAreaAndEstado(@Param("area") String area, @Param("estado") String estado);
} 