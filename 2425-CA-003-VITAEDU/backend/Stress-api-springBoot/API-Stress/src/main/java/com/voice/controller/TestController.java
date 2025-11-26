package com.voice.controller;

import com.voice.dto.TestDTO;
import com.voice.service.TestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/v1/tests")
@CrossOrigin(origins = "*")
public class TestController {

    @Autowired
    private TestService testService;

    // GET - Obtener todos los tests (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<TestDTO>> getAllTests() {
        List<TestDTO> tests = testService.getAllTests();
        return ResponseEntity.ok(tests);
    }

    // GET - Obtener test por ID (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<TestDTO> getTestById(@PathVariable Long id) {
        TestDTO test = testService.getTestById(id);
        return ResponseEntity.ok(test);
    }

    // GET - Obtener tests de la universidad del estudiante (ESTUDIANTE)
    @GetMapping("/mi-universidad")
    @PreAuthorize("hasRole('ESTUDIANTE')")
    public ResponseEntity<List<TestDTO>> getTestsMiUniversidad() {
        List<TestDTO> tests = testService.getTestsByEstudianteUniversidad();
        return ResponseEntity.ok(tests);
    }

    // POST - Crear nuevo test (ADMIN, COLABORADOR, ESTUDIANTE)
    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<TestDTO> createTest(@Valid @RequestBody TestDTO testDTO) {
        TestDTO createdTest = testService.createTest(testDTO);
        return ResponseEntity.ok(createdTest);
    }

    // PUT - Actualizar test (ADMIN, COLABORADOR, ESTUDIANTE)
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<TestDTO> updateTest(@PathVariable Long id, @Valid @RequestBody TestDTO testDTO) {
        TestDTO updatedTest = testService.updateTest(id, testDTO);
        return ResponseEntity.ok(updatedTest);
    }

    // DELETE - Eliminar test (ADMIN, COLABORADOR, ESTUDIANTE)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<Void> deleteTest(@PathVariable Long id) {
        testService.deleteTest(id);
        return ResponseEntity.noContent().build();
    }

    // GET - Obtener tests por universidad (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/universidad/{universidadId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<TestDTO>> getTestsByUniversidad(@PathVariable Long universidadId) {
        List<TestDTO> tests = testService.getTestsByUniversidad(universidadId);
        return ResponseEntity.ok(tests);
    }

    // GET - Obtener tests por colaborador (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/colaborador/{colaboradorId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<TestDTO>> getTestsByColaborador(@PathVariable Long colaboradorId) {
        List<TestDTO> tests = testService.getTestsByColaborador(colaboradorId);
        return ResponseEntity.ok(tests);
    }
} 