package com.voice.controller;

import com.voice.model.Area;
import com.voice.repository.AreaRepository;
import com.voice.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/v1/areas")
@CrossOrigin(origins = "*")
public class AreaController {

    @Autowired
    private AreaRepository areaRepository;

    // GET - Obtener todas las áreas (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping
    public ResponseEntity<List<Area>> getAllAreas() {
        List<Area> areas = areaRepository.findAll();
        return ResponseEntity.ok(areas);
    }

    // GET - Obtener área por ID (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/{id}")
    public ResponseEntity<Area> getAreaById(@PathVariable Long id) {
        Area area = areaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Área no encontrada con id: " + id));
        return ResponseEntity.ok(area);
    }

    // GET - Obtener áreas por universidad (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/universidad/{universidadId}")
    public ResponseEntity<List<Area>> getAreasByUniversidad(@PathVariable Long universidadId) {
        List<Area> areas = areaRepository.findByUniversidadId(universidadId);
        return ResponseEntity.ok(areas);
    }

    // POST - Crear nueva área (ADMIN, COLABORADOR)
    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<Area> createArea(@Valid @RequestBody Area area) {
        Area savedArea = areaRepository.save(area);
        return ResponseEntity.ok(savedArea);
    }

    // PUT - Actualizar área (ADMIN, COLABORADOR)
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<Area> updateArea(@PathVariable Long id, @Valid @RequestBody Area areaDetails) {
        Area area = areaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Área no encontrada con id: " + id));
        
        area.setNombre(areaDetails.getNombre());
        area.setUniversidad(areaDetails.getUniversidad());
        
        Area updatedArea = areaRepository.save(area);
        return ResponseEntity.ok(updatedArea);
    }

    // DELETE - Eliminar área (ADMIN)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteArea(@PathVariable Long id) {
        if (!areaRepository.existsById(id)) {
            throw new ResourceNotFoundException("Área no encontrada con id: " + id);
        }
        areaRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
} 