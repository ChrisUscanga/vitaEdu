package com.voice.controller;

import com.voice.model.Universidad;
import com.voice.repository.UniversidadRepository;
import com.voice.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/v1/universidades")
@CrossOrigin(origins = "*")
public class UniversidadController {

    @Autowired
    private UniversidadRepository universidadRepository;

    // GET - Obtener todas las universidades (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping
    public ResponseEntity<List<Universidad>> getAllUniversidades() {
        List<Universidad> universidades = universidadRepository.findAll();
        return ResponseEntity.ok(universidades);
    }

    // GET - Obtener universidad por ID (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/{id}")
    public ResponseEntity<Universidad> getUniversidadById(@PathVariable Long id) {
        Universidad universidad = universidadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Universidad no encontrada con id: " + id));
        return ResponseEntity.ok(universidad);
    }

    // POST - Crear nueva universidad (ADMIN)
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Universidad> createUniversidad(@Valid @RequestBody Universidad universidad) {
        Universidad savedUniversidad = universidadRepository.save(universidad);
        return ResponseEntity.ok(savedUniversidad);
    }

    // PUT - Actualizar universidad (ADMIN)
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Universidad> updateUniversidad(@PathVariable Long id, @Valid @RequestBody Universidad universidadDetails) {
        Universidad universidad = universidadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Universidad no encontrada con id: " + id));
        
        universidad.setNombre(universidadDetails.getNombre());
        universidad.setClave(universidadDetails.getClave());
        universidad.setUbicacion(universidadDetails.getUbicacion());
        
        Universidad updatedUniversidad = universidadRepository.save(universidad);
        return ResponseEntity.ok(updatedUniversidad);
    }

    // DELETE - Eliminar universidad (ADMIN)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteUniversidad(@PathVariable Long id) {
        if (!universidadRepository.existsById(id)) {
            throw new ResourceNotFoundException("Universidad no encontrada con id: " + id);
        }
        universidadRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
} 