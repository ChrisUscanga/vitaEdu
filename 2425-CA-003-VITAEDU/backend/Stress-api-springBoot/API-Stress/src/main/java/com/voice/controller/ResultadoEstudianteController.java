package com.voice.controller;

import com.voice.dto.ResultadoEstudianteDTO;
import com.voice.service.ResultadoEstudianteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.List;
import com.voice.service.user.UserService;
import com.voice.repository.EstudianteRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import com.voice.model.Estudiante;
import com.voice.model.User;

@RestController
@RequestMapping("/api/v1/resultados")
@CrossOrigin(origins = "*")
public class ResultadoEstudianteController {

    @Autowired
    private ResultadoEstudianteService resultadoService;
    @Autowired
    private UserService userService;
    @Autowired
    private EstudianteRepository estudianteRepository;

    // GET - Obtener todos los resultados (ADMIN, COLABORADOR)
    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<ResultadoEstudianteDTO>> getAllResultados() {
        List<ResultadoEstudianteDTO> resultados = resultadoService.getAllResultados();
        return ResponseEntity.ok(resultados);
    }

    // GET - Obtener resultado por ID (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<ResultadoEstudianteDTO> getResultadoById(@PathVariable Long id) {
        ResultadoEstudianteDTO resultado = resultadoService.getResultadoById(id);
        return ResponseEntity.ok(resultado);
    }

    // POST - Crear nuevo resultado (ADMIN, COLABORADOR, ESTUDIANTE)
    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<ResultadoEstudianteDTO> createResultado(@Valid @RequestBody ResultadoEstudianteDTO resultadoDTO) {
        ResultadoEstudianteDTO createdResultado = resultadoService.createResultado(resultadoDTO);
        return ResponseEntity.ok(createdResultado);
    }

    // PUT - Actualizar resultado (ADMIN, COLABORADOR)
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<ResultadoEstudianteDTO> updateResultado(@PathVariable Long id, @Valid @RequestBody ResultadoEstudianteDTO resultadoDTO) {
        ResultadoEstudianteDTO updatedResultado = resultadoService.updateResultado(id, resultadoDTO);
        return ResponseEntity.ok(updatedResultado);
    }

    // DELETE - Eliminar resultado (ADMIN)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<Void> deleteResultado(@PathVariable Long id) {
        resultadoService.deleteResultado(id);
        return ResponseEntity.noContent().build();
    }

    // GET - Obtener resultados por estudiante (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/estudiante/{estudianteId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<ResultadoEstudianteDTO>> getResultadosByEstudiante(@PathVariable Long estudianteId) {
        List<ResultadoEstudianteDTO> resultados = resultadoService.getResultadosByEstudiante(estudianteId);
        return ResponseEntity.ok(resultados);
    }

    // GET - Obtener resultado por estudiante y fecha (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/estudiante/{estudianteId}/fecha/{fecha}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<ResultadoEstudianteDTO> getResultadoByEstudianteAndFecha(
            @PathVariable Long estudianteId,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fecha) {
        ResultadoEstudianteDTO resultado = resultadoService.getResultadoByEstudianteAndFecha(estudianteId, fecha);
        return ResponseEntity.ok(resultado);
    }

    // GET - Obtener resultados por estudiante y rango de fechas (ADMIN, COLABORADOR, ESTUDIANTE)
    @GetMapping("/estudiante/{estudianteId}/rango")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<ResultadoEstudianteDTO>> getResultadosByEstudianteAndFechaBetween(
            @PathVariable Long estudianteId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fechaInicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fechaFin) {
        List<ResultadoEstudianteDTO> resultados = resultadoService.getResultadosByEstudianteAndFechaBetween(estudianteId, fechaInicio, fechaFin);
        return ResponseEntity.ok(resultados);
    }

    // GET - Obtener resultados del estudiante autenticado
    @GetMapping("/me")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<List<ResultadoEstudianteDTO>> getMisResultados() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email;
        Object principal = authentication.getPrincipal();
        if (principal instanceof UserDetails) {
            email = ((UserDetails) principal).getUsername();
        } else if (principal instanceof String) {
            email = (String) principal;
        } else {
            throw new RuntimeException("No se pudo obtener el email del usuario autenticado");
        }
        Estudiante estudiante = estudianteRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("No se encontró el estudiante para el usuario actual"));
        List<ResultadoEstudianteDTO> resultados = resultadoService.getResultadosByEstudiante(estudiante.getId());
        return ResponseEntity.ok(resultados);
    }
} 