package com.voice.controller;

import com.voice.model.Colaborador;
import com.voice.repository.ColaboradorRepository;
import com.voice.exception.ResourceNotFoundException;
import com.voice.dto.ColaboradorRegistroDTO;
import com.voice.model.Role;
import com.voice.model.Universidad;
import com.voice.repository.UniversidadRepository;
import com.voice.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import com.voice.model.User;
import jakarta.validation.constraints.NotNull;

@RestController
@RequestMapping("/api/v1/colaboradores")
@CrossOrigin(origins = "*")
public class ColaboradorController {

    @Autowired
    private ColaboradorRepository colaboradorRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private UniversidadRepository universidadRepository;
    
    @Autowired
    private UserRepository userRepository;

    // GET - Obtener todos los colaboradores (ADMIN, COLABORADOR)
    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<List<Colaborador>> getAllColaboradores() {
        List<Colaborador> colaboradores = colaboradorRepository.findAll();
        return ResponseEntity.ok(colaboradores);
    }

    // GET - Obtener colaborador por ID (ADMIN, COLABORADOR)
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<Colaborador> getColaboradorById(@PathVariable Long id) {
        Colaborador colaborador = colaboradorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Colaborador no encontrado con id: " + id));
        return ResponseEntity.ok(colaborador);
    }

    // GET - Obtener colaboradores por universidad (ADMIN, COLABORADOR)
    @GetMapping("/universidad/{universidadId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<List<Colaborador>> getColaboradoresByUniversidad(@PathVariable Long universidadId) {
        List<Colaborador> colaboradores = colaboradorRepository.findByUniversidadId(universidadId);
        return ResponseEntity.ok(colaboradores);
    }

    // POST - Crear nuevo colaborador (ADMIN)
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Colaborador> createColaborador(@Valid @RequestBody Colaborador colaborador) {
        Colaborador savedColaborador = colaboradorRepository.save(colaborador);
        return ResponseEntity.ok(savedColaborador);
    }

    // POST - Registro público de colaboradores (sin autenticación)
    @PostMapping("/register")
    public ResponseEntity<Colaborador> registerColaborador(@Valid @RequestBody ColaboradorRegistroDTO registroDTO) {
        // Verificar que el email no exista en la tabla users
        if (userRepository.findByEmail(registroDTO.getEmail()).isPresent()) {
            throw new RuntimeException("El email ya está registrado");
        }
        
        // Buscar la universidad
        Universidad universidad = universidadRepository.findById(registroDTO.getUniversidadId())
                .orElseThrow(() -> new RuntimeException("Universidad no encontrada con ID: " + registroDTO.getUniversidadId()));
        
        // Crear el colaborador
        Colaborador colaborador = new Colaborador();
        colaborador.setNombre(registroDTO.getNombre());
        colaborador.setApellidoPaterno(registroDTO.getApellidoPaterno());
        colaborador.setApellidoMaterno(registroDTO.getApellidoMaterno());
        colaborador.setEmail(registroDTO.getEmail());
        colaborador.setPassword(passwordEncoder.encode(registroDTO.getPassword()));
        colaborador.setRole(Role.COLABORADOR);
        colaborador.setEspecialidad(registroDTO.getEspecialidad());
        colaborador.setCedula(registroDTO.getCedula());
        colaborador.setEdad(registroDTO.getEdad());
        colaborador.setUniversidad(universidad);
        
        Colaborador savedColaborador = colaboradorRepository.save(colaborador);
        return ResponseEntity.ok(savedColaborador);
    }

    // PUT - Actualizar colaborador (ADMIN, COLABORADOR)
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<Colaborador> updateColaborador(@PathVariable Long id, @Valid @RequestBody Colaborador colaboradorDetails) {
        Colaborador colaborador = colaboradorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Colaborador no encontrado con id: " + id));
        
        colaborador.setNombre(colaboradorDetails.getNombre());
        colaborador.setApellidoPaterno(colaboradorDetails.getApellidoPaterno());
        colaborador.setApellidoMaterno(colaboradorDetails.getApellidoMaterno());
        colaborador.setEmail(colaboradorDetails.getEmail());
        colaborador.setEspecialidad(colaboradorDetails.getEspecialidad());
        colaborador.setCedula(colaboradorDetails.getCedula());
        colaborador.setEdad(colaboradorDetails.getEdad());
        colaborador.setUniversidad(colaboradorDetails.getUniversidad());
        
        Colaborador updatedColaborador = colaboradorRepository.save(colaborador);
        return ResponseEntity.ok(updatedColaborador);
    }

    // DELETE - Eliminar colaborador (ADMIN)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteColaborador(@PathVariable Long id) {
        if (!colaboradorRepository.existsById(id)) {
            throw new ResourceNotFoundException("Colaborador no encontrado con id: " + id);
        }
        colaboradorRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // DELETE - Eliminar colaborador por email (solo para debugging)
    @DeleteMapping("/by-email")
    public ResponseEntity<Void> deleteColaboradorByEmail(@RequestParam String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con email: " + email));
        
        // Verificar que sea un colaborador
        if (user.getRole() != Role.COLABORADOR) {
            throw new RuntimeException("El usuario no es un colaborador");
        }
        
        userRepository.delete(user);
        return ResponseEntity.noContent().build();
    }
} 