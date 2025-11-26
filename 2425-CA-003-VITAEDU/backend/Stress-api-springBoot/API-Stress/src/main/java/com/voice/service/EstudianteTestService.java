package com.voice.service;

import com.voice.dto.EstudianteTestDTO;
import com.voice.dto.TestDTO;
import com.voice.model.EstudianteTest;
import com.voice.model.Estudiante;
import com.voice.model.Test;
import com.voice.repository.EstudianteTestRepository;
import com.voice.repository.EstudianteRepository;
import com.voice.repository.TestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import com.voice.security.CustomUserDetails;

@Service
public class EstudianteTestService {
    @Autowired
    private EstudianteTestRepository estudianteTestRepository;
    @Autowired
    private EstudianteRepository estudianteRepository;
    @Autowired
    private TestRepository testRepository;

    public List<EstudianteTestDTO> getAll() {
        return estudianteTestRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    public EstudianteTestDTO getById(Long id) {
        EstudianteTest entity = estudianteTestRepository.findById(id).orElseThrow(() -> new RuntimeException("No encontrado"));
        return toDTO(entity);
    }

    public EstudianteTestDTO create(EstudianteTestDTO dto) {
        EstudianteTest entity = toEntity(dto);
        return toDTO(estudianteTestRepository.save(entity));
    }

    public EstudianteTestDTO update(Long id, EstudianteTestDTO dto) {
        EstudianteTest entity = estudianteTestRepository.findById(id).orElseThrow(() -> new RuntimeException("No encontrado"));
        entity.setResultado(dto.getResultado());
        entity.setJsonPreguntas(dto.getJsonPreguntas());
        if (dto.getEstudianteId() != null) {
            Estudiante estudiante = estudianteRepository.findById(dto.getEstudianteId()).orElseThrow(() -> new RuntimeException("Estudiante no encontrado"));
            entity.setEstudiante(estudiante);
        }
        if (dto.getTestId() != null) {
            Test test = testRepository.findById(dto.getTestId()).orElseThrow(() -> new RuntimeException("Test no encontrado"));
            entity.setTest(test);
        }
        return toDTO(estudianteTestRepository.save(entity));
    }

    public void delete(Long id) {
        estudianteTestRepository.deleteById(id);
    }

    public List<EstudianteTestDTO> getByCurrentEstudiante() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        Estudiante estudiante = estudianteRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Estudiante no encontrado"));
        return estudianteTestRepository.findByEstudianteId(estudiante.getId())
            .stream().map(this::toDTO).collect(java.util.stream.Collectors.toList());
    }

    private EstudianteTestDTO toDTO(EstudianteTest entity) {
        EstudianteTestDTO dto = new EstudianteTestDTO();
        dto.setId(entity.getId());
        dto.setFechaAsignacion(entity.getFechaAsignacion());
        dto.setResultado(entity.getResultado());
        dto.setJsonPreguntas(entity.getJsonPreguntas());
        if (entity.getEstudiante() != null) dto.setEstudianteId(entity.getEstudiante().getId());
        if (entity.getTest() != null) {
            dto.setTestId(entity.getTest().getIdTest());
            // Expandir información del test
            TestDTO testDTO = new TestDTO();
            testDTO.setIdTest(entity.getTest().getIdTest());
            testDTO.setTitulo(entity.getTest().getTitulo());
            testDTO.setSubtitulo(entity.getTest().getSubtitulo());
            testDTO.setDescripcion(entity.getTest().getDescripcion());
            testDTO.setArea(entity.getTest().getArea());
            testDTO.setRangoEstres(entity.getTest().getRangoEstres());
            testDTO.setRangoEdad(entity.getTest().getRangoEdad());
            testDTO.setEstado(entity.getTest().getEstado());
            testDTO.setJsonTest(entity.getTest().getJsonTest());
            testDTO.setColaboradorId(entity.getTest().getColaborador() != null ? entity.getTest().getColaborador().getId() : null);
            testDTO.setUniversidadId(entity.getTest().getUniversidad() != null ? entity.getTest().getUniversidad().getId() : null);
            dto.setTest(testDTO);
        }
        return dto;
    }

    private EstudianteTest toEntity(EstudianteTestDTO dto) {
        EstudianteTest entity = new EstudianteTest();
        entity.setId(dto.getId());
        entity.setFechaAsignacion(dto.getFechaAsignacion());
        entity.setResultado(dto.getResultado());
        entity.setJsonPreguntas(dto.getJsonPreguntas());
        if (dto.getEstudianteId() != null) {
            Estudiante estudiante = estudianteRepository.findById(dto.getEstudianteId()).orElseThrow(() -> new RuntimeException("Estudiante no encontrado"));
            entity.setEstudiante(estudiante);
        }
        if (dto.getTestId() != null) {
            Test test = testRepository.findById(dto.getTestId()).orElseThrow(() -> new RuntimeException("Test no encontrado"));
            entity.setTest(test);
        }
        return entity;
    }
} 