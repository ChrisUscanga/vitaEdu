package com.voice.repository;

import com.voice.model.EstudianteTest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EstudianteTestRepository extends JpaRepository<EstudianteTest, Long> {
    List<EstudianteTest> findByEstudianteId(Long estudianteId);
} 