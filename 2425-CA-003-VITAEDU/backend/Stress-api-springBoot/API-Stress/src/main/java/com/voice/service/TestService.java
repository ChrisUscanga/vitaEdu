package com.voice.service;

import com.voice.dto.TestDTO;
import com.voice.exception.ResourceNotFoundException;
import com.voice.model.Test;
import com.voice.model.Colaborador;
import com.voice.model.Universidad;
import com.voice.model.Estudiante;
import com.voice.repository.TestRepository;
import com.voice.repository.ColaboradorRepository;
import com.voice.repository.UniversidadRepository;
import com.voice.repository.EstudianteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private ColaboradorRepository colaboradorRepository;

    @Autowired
    private UniversidadRepository universidadRepository;

    @Autowired
    private EstudianteRepository estudianteRepository;

    public List<TestDTO> getAllTests() {
        return testRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public TestDTO getTestById(Long id) {
        Test test = testRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Test no encontrado con id: " + id));
        return convertToDTO(test);
    }

    public List<TestDTO> getTestsByEstudianteUniversidad() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String userEmail = authentication.getName();
        
        Estudiante estudiante = estudianteRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Estudiante no encontrado"));
        
        if (estudiante.getUniversidad() == null) {
            throw new ResourceNotFoundException("El estudiante no tiene una universidad asignada");
        }
        
        return testRepository.findByUniversidadId(estudiante.getUniversidad().getId()).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public TestDTO createTest(TestDTO testDTO) {
        Test test = convertToEntity(testDTO);
        Test savedTest = testRepository.save(test);
        return convertToDTO(savedTest);
    }

    public TestDTO updateTest(Long id, TestDTO testDTO) {
        Test existingTest = testRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Test no encontrado con id: " + id));
        
        updateTestFromDTO(existingTest, testDTO);
        Test updatedTest = testRepository.save(existingTest);
        return convertToDTO(updatedTest);
    }

    public void deleteTest(Long id) {
        if (!testRepository.existsById(id)) {
            throw new ResourceNotFoundException("Test no encontrado con id: " + id);
        }
        testRepository.deleteById(id);
    }

    public List<TestDTO> getTestsByUniversidad(Long universidadId) {
        return testRepository.findByUniversidadId(universidadId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<TestDTO> getTestsByColaborador(Long colaboradorId) {
        return testRepository.findByColaboradorId(colaboradorId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private TestDTO convertToDTO(Test test) {
        TestDTO dto = new TestDTO();
        dto.setIdTest(test.getIdTest());
        dto.setTitulo(test.getTitulo());
        dto.setSubtitulo(test.getSubtitulo());
        dto.setDescripcion(test.getDescripcion());
        dto.setArea(test.getArea());
        dto.setRangoEstres(test.getRangoEstres());
        dto.setRangoEdad(test.getRangoEdad());
        dto.setEstado(test.getEstado());
        dto.setJsonTest(test.getJsonTest());
        if (test.getColaborador() != null) {
            dto.setColaboradorId(test.getColaborador().getId());
        }
        if (test.getUniversidad() != null) {
            dto.setUniversidadId(test.getUniversidad().getId());
        }
        return dto;
    }

    private Test convertToEntity(TestDTO dto) {
        Test test = new Test();
        test.setTitulo(dto.getTitulo());
        test.setSubtitulo(dto.getSubtitulo());
        test.setDescripcion(dto.getDescripcion());
        test.setArea(dto.getArea());
        test.setRangoEstres(dto.getRangoEstres());
        test.setRangoEdad(dto.getRangoEdad());
        test.setEstado(dto.getEstado());
        test.setJsonTest(dto.getJsonTest());
        
        if (dto.getColaboradorId() != null) {
            Colaborador colaborador = colaboradorRepository.findById(dto.getColaboradorId())
                    .orElseThrow(() -> new ResourceNotFoundException("Colaborador no encontrado"));
            test.setColaborador(colaborador);
        }
        
        if (dto.getUniversidadId() != null) {
            Universidad universidad = universidadRepository.findById(dto.getUniversidadId())
                    .orElseThrow(() -> new ResourceNotFoundException("Universidad no encontrada"));
            test.setUniversidad(universidad);
        }
        
        return test;
    }

    private void updateTestFromDTO(Test test, TestDTO dto) {
        if (dto.getTitulo() != null) test.setTitulo(dto.getTitulo());
        if (dto.getSubtitulo() != null) test.setSubtitulo(dto.getSubtitulo());
        if (dto.getDescripcion() != null) test.setDescripcion(dto.getDescripcion());
        if (dto.getArea() != null) test.setArea(dto.getArea());
        if (dto.getRangoEstres() != null) test.setRangoEstres(dto.getRangoEstres());
        if (dto.getRangoEdad() != null) test.setRangoEdad(dto.getRangoEdad());
        if (dto.getEstado() != null) test.setEstado(dto.getEstado());
        if (dto.getJsonTest() != null) test.setJsonTest(dto.getJsonTest());
        
        if (dto.getColaboradorId() != null) {
            Colaborador colaborador = colaboradorRepository.findById(dto.getColaboradorId())
                    .orElseThrow(() -> new ResourceNotFoundException("Colaborador no encontrado"));
            test.setColaborador(colaborador);
        }
        
        if (dto.getUniversidadId() != null) {
            Universidad universidad = universidadRepository.findById(dto.getUniversidadId())
                    .orElseThrow(() -> new ResourceNotFoundException("Universidad no encontrada"));
            test.setUniversidad(universidad);
        }
    }
} 