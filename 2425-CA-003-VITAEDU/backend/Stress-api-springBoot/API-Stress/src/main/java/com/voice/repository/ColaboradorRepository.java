package com.voice.repository;

import com.voice.model.Colaborador;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
 
public interface ColaboradorRepository extends JpaRepository<Colaborador, Long> {
    List<Colaborador> findByUniversidadId(Long universidadId);
} 