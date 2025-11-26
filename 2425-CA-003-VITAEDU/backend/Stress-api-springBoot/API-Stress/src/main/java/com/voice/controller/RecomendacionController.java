package com.voice.controller;

import com.voice.dto.RecomendacionDTO;
import com.voice.service.RecomendacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/v1/recomendaciones")
@CrossOrigin(origins = "*")
public class RecomendacionController {

    @Autowired
    private RecomendacionService recomendacionService;

    // GET - Obtener todas las recomendaciones (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<RecomendacionDTO>> getAllRecomendaciones() {
        List<RecomendacionDTO> recomendaciones = recomendacionService.getAllRecomendaciones();
        return ResponseEntity.ok(recomendaciones);
    }

    // GET - Obtener recomendación por ID (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<RecomendacionDTO> getRecomendacionById(@PathVariable Long id) {
        RecomendacionDTO recomendacion = recomendacionService.getRecomendacionById(id);
        return ResponseEntity.ok(recomendacion);
    }

    // POST - Crear nueva recomendación (ADMIN, COLABORADOR)
    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<RecomendacionDTO> createRecomendacion(@Valid @RequestBody RecomendacionDTO recomendacionDTO) {
        RecomendacionDTO createdRecomendacion = recomendacionService.createRecomendacion(recomendacionDTO);
        return ResponseEntity.ok(createdRecomendacion);
    }

    // PUT - Actualizar recomendación (ADMIN, COLABORADOR)
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<RecomendacionDTO> updateRecomendacion(@PathVariable Long id, @Valid @RequestBody RecomendacionDTO recomendacionDTO) {
        RecomendacionDTO updatedRecomendacion = recomendacionService.updateRecomendacion(id, recomendacionDTO);
        return ResponseEntity.ok(updatedRecomendacion);
    }

    // DELETE - Eliminar recomendación (ADMIN)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteRecomendacion(@PathVariable Long id) {
        recomendacionService.deleteRecomendacion(id);
        return ResponseEntity.noContent().build();
    }

    // GET - Obtener recomendaciones por universidad (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/universidad/{universidadId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<RecomendacionDTO>> getRecomendacionesByUniversidad(@PathVariable Long universidadId) {
        List<RecomendacionDTO> recomendaciones = recomendacionService.getRecomendacionesByUniversidad(universidadId);
        return ResponseEntity.ok(recomendaciones);
    }

    // GET - Obtener recomendaciones por colaborador (ADMIN, COLABORADOR)
    @GetMapping("/colaborador/{colaboradorId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<List<RecomendacionDTO>> getRecomendacionesByColaborador(@PathVariable Long colaboradorId) {
        List<RecomendacionDTO> recomendaciones = recomendacionService.getRecomendacionesByColaborador(colaboradorId);
        return ResponseEntity.ok(recomendaciones);
    }

    // GET - Obtener recomendaciones por área (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/area/{areaId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<RecomendacionDTO>> getRecomendacionesByArea(@PathVariable Long areaId) {
        List<RecomendacionDTO> recomendaciones = recomendacionService.getRecomendacionesByArea(areaId);
        return ResponseEntity.ok(recomendaciones);
    }
} 