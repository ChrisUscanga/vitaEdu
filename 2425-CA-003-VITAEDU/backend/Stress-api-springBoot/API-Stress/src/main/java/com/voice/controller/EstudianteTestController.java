package com.voice.controller;

import com.voice.dto.EstudianteTestDTO;
import com.voice.service.EstudianteTestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/estudiante-tests")
@CrossOrigin(origins = "*")
public class EstudianteTestController {

    @Autowired
    private EstudianteTestService estudianteTestService;

    // GET - Obtener todos los registros
    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<EstudianteTestDTO>> getAll() {
        return ResponseEntity.ok(estudianteTestService.getAll());
    }

    // GET - Obtener registro por ID
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<EstudianteTestDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(estudianteTestService.getById(id));
    }

    // GET - Obtener los registros del estudiante autenticado
    @GetMapping("/me")
    @PreAuthorize("hasRole('ESTUDIANTE')")
    public ResponseEntity<List<EstudianteTestDTO>> getMyTests() {
        return ResponseEntity.ok(estudianteTestService.getByCurrentEstudiante());
    }

    // POST - Crear nuevo registro
    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<EstudianteTestDTO> create(@RequestBody EstudianteTestDTO dto) {
        return ResponseEntity.ok(estudianteTestService.create(dto));
    }

    // PUT - Actualizar registro
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<EstudianteTestDTO> update(@PathVariable Long id, @RequestBody EstudianteTestDTO dto) {
        return ResponseEntity.ok(estudianteTestService.update(id, dto));
    }

    // DELETE - Eliminar registro
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        estudianteTestService.delete(id);
        return ResponseEntity.noContent().build();
    }
} 