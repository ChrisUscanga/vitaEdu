package com.voice.controller;

import com.voice.model.Estudiante;
import com.voice.model.EstudianteTabla;
import com.voice.model.User;
import com.voice.repository.EstudianteRepository;
import com.voice.repository.EstudianteTablaRepository;
import com.voice.repository.UserRepository;
import com.voice.service.EstudiantePerfilService;
import com.voice.dto.EstudiantePerfilDTO;
import com.voice.exception.ResourceNotFoundException;
import com.voice.dto.EstudianteRegistroDTO;
import com.voice.model.Role;
import com.voice.model.Universidad;
import com.voice.model.Area;
import com.voice.repository.UniversidadRepository;
import com.voice.repository.AreaRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.core.Authentication;
import java.time.LocalDate;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/v1/estudiantes")
@CrossOrigin(origins = "*")
public class EstudianteController {

    @Autowired
    private EstudianteRepository estudianteRepository;
    
    @Autowired
    private EstudianteTablaRepository estudianteTablaRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private EstudiantePerfilService estudiantePerfilService;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private UniversidadRepository universidadRepository;
    
    @Autowired
    private AreaRepository areaRepository;

    // GET - Obtener todos los estudiantes (ADMIN, COLABORADOR)
    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<List<Estudiante>> getAllEstudiantes() {
        List<Estudiante> estudiantes = estudianteRepository.findAll();
        return ResponseEntity.ok(estudiantes);
    }

    // GET - Obtener estudiante por ID (ADMIN, COLABORADOR)
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<Estudiante> getEstudianteById(@PathVariable Long id) {
        Estudiante estudiante = estudianteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Estudiante no encontrado con id: " + id));
        return ResponseEntity.ok(estudiante);
    }

    // GET - Obtener mi perfil completo de estudiante (ESTUDIANTE)
    @GetMapping("/me")
    @PreAuthorize("hasRole('ESTUDIANTE')")
    public ResponseEntity<User> getMyEstudianteProfile() {
        // Obtener el usuario autenticado actual
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        
        // Buscar el usuario en la tabla User (igual que el login)
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        
        return ResponseEntity.ok(user);
    }

    /**
     * Sincroniza un usuario existente creando su registro en la tabla estudiante
     */
    private void sincronizarEstudianteFaltante(String userEmail) {
        // Buscar el usuario en la tabla users
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        
        // Verificar que sea un estudiante
        if (user.getRole() != com.voice.model.Role.ESTUDIANTE) {
            throw new ResourceNotFoundException("El usuario no es un estudiante");
        }
        
        // Crear el registro en la tabla estudiante
        EstudianteTabla estudiante = new EstudianteTabla();
        estudiante.setNombre(user.getNombre());
        estudiante.setApellidoPaterno(user.getApellidoPaterno());
        estudiante.setApellidoMaterno(user.getApellidoMaterno());
        estudiante.setEmail(user.getEmail());
        estudiante.setPassword(user.getPassword());
        estudiante.setNacionalidad("México");
        estudiante.setGenero("No especificado");
        estudiante.setGrado("No especificado");
        
        estudianteTablaRepository.save(estudiante);
    }

    // GET - Obtener estudiantes por universidad (ADMIN, COLABORADOR)
    @GetMapping("/universidad/{universidadId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<List<Estudiante>> getEstudiantesByUniversidad(@PathVariable Long universidadId) {
        List<Estudiante> estudiantes = estudianteRepository.findByUniversidadId(universidadId);
        return ResponseEntity.ok(estudiantes);
    }

    // GET - Obtener estudiantes por área (ADMIN, COLABORADOR)
    @GetMapping("/area/{areaId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<List<Estudiante>> getEstudiantesByArea(@PathVariable Long areaId) {
        List<Estudiante> estudiantes = estudianteRepository.findByAreaId(areaId);
        return ResponseEntity.ok(estudiantes);
    }

    // POST - Crear nuevo estudiante (ADMIN, COLABORADOR)
    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR')")
    public ResponseEntity<Estudiante> createEstudiante(@Valid @RequestBody Estudiante estudiante) {
        Estudiante savedEstudiante = estudianteRepository.save(estudiante);
        return ResponseEntity.ok(savedEstudiante);
    }

    // POST - Registro público de estudiantes (sin autenticación)
    @PostMapping("/register")
    public ResponseEntity<Estudiante> registerEstudiante(@Valid @RequestBody EstudianteRegistroDTO registroDTO) {
        // Verificar que el email no exista
        if (userRepository.findByEmail(registroDTO.getEmail()).isPresent()) {
            throw new RuntimeException("El email ya está registrado");
        }
        
        // Buscar la universidad y área
        Universidad universidad = universidadRepository.findById(registroDTO.getUniversidadId())
                .orElseThrow(() -> new RuntimeException("Universidad no encontrada con ID: " + registroDTO.getUniversidadId()));
        
        Area area = areaRepository.findById(registroDTO.getAreaId())
                .orElseThrow(() -> new RuntimeException("Área no encontrada con ID: " + registroDTO.getAreaId()));
        
        // Crear el estudiante
        Estudiante estudiante = new Estudiante();
        estudiante.setNombre(registroDTO.getNombre());
        estudiante.setApellidoPaterno(registroDTO.getApellidoPaterno());
        estudiante.setApellidoMaterno(registroDTO.getApellidoMaterno());
        estudiante.setEmail(registroDTO.getEmail());
        estudiante.setPassword(passwordEncoder.encode(registroDTO.getPassword()));
        estudiante.setRole(Role.ESTUDIANTE);
        estudiante.setFechaNacimiento(registroDTO.getFechaNacimiento());
        estudiante.setNacionalidad(registroDTO.getNacionalidad());
        estudiante.setGenero(registroDTO.getGenero());
        estudiante.setGrado(registroDTO.getGrado());
        estudiante.setUniversidad(universidad);
        estudiante.setArea(area);
        
        Estudiante savedEstudiante = estudianteRepository.save(estudiante);
        return ResponseEntity.ok(savedEstudiante);
    }

    // PUT - Actualizar estudiante (ADMIN, COLABORADOR, ESTUDIANTE)
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('COLABORADOR') or hasRole('ESTUDIANTE')")
    public ResponseEntity<Estudiante> updateEstudiante(@PathVariable Long id, @Valid @RequestBody Estudiante estudianteDetails) {
        Estudiante estudiante = estudianteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Estudiante no encontrado con id: " + id));
        
        estudiante.setNombre(estudianteDetails.getNombre());
        estudiante.setApellidoPaterno(estudianteDetails.getApellidoPaterno());
        estudiante.setApellidoMaterno(estudianteDetails.getApellidoMaterno());
        estudiante.setEmail(estudianteDetails.getEmail());
        estudiante.setFechaNacimiento(estudianteDetails.getFechaNacimiento());
        estudiante.setNacionalidad(estudianteDetails.getNacionalidad());
        estudiante.setGenero(estudianteDetails.getGenero());
        estudiante.setGrado(estudianteDetails.getGrado());
        estudiante.setUniversidad(estudianteDetails.getUniversidad());
        estudiante.setArea(estudianteDetails.getArea());
        
        Estudiante updatedEstudiante = estudianteRepository.save(estudiante);
        return ResponseEntity.ok(updatedEstudiante);
    }

    // PUT - Actualizar mi perfil de estudiante (ESTUDIANTE)
    @PutMapping("/me")
    @PreAuthorize("hasRole('ESTUDIANTE')")
    public ResponseEntity<EstudiantePerfilDTO> updateMyEstudianteProfile(@Valid @RequestBody EstudianteTabla estudianteDetails) {
        // Obtener el usuario autenticado actual
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        EstudianteTabla estudiante = estudianteTablaRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Perfil de estudiante no encontrado"));
        
        // Actualizar solo los campos permitidos
        if (estudianteDetails.getNombre() != null) {
            estudiante.setNombre(estudianteDetails.getNombre());
        }
        if (estudianteDetails.getApellidoPaterno() != null) {
            estudiante.setApellidoPaterno(estudianteDetails.getApellidoPaterno());
        }
        if (estudianteDetails.getApellidoMaterno() != null) {
            estudiante.setApellidoMaterno(estudianteDetails.getApellidoMaterno());
        }
        if (estudianteDetails.getFechaNacimiento() != null) {
            estudiante.setFechaNacimiento(estudianteDetails.getFechaNacimiento());
        }
        if (estudianteDetails.getNacionalidad() != null) {
            estudiante.setNacionalidad(estudianteDetails.getNacionalidad());
        }
        if (estudianteDetails.getGenero() != null) {
            estudiante.setGenero(estudianteDetails.getGenero());
        }
        if (estudianteDetails.getGrado() != null) {
            estudiante.setGrado(estudianteDetails.getGrado());
        }
        if (estudianteDetails.getUniversidad() != null) {
            estudiante.setUniversidad(estudianteDetails.getUniversidad());
        }
        if (estudianteDetails.getArea() != null) {
            estudiante.setArea(estudianteDetails.getArea());
        }
        
        EstudianteTabla updatedEstudiante = estudianteTablaRepository.save(estudiante);
        EstudiantePerfilDTO perfilActualizado = estudiantePerfilService.getPerfilCompleto(updatedEstudiante.getEmail());
        return ResponseEntity.ok(perfilActualizado);
    }

    // POST - Sincronizar estudiantes faltantes (ADMIN)
    @PostMapping("/sincronizar")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> sincronizarEstudiantesFaltantes() {
        try {
            // Buscar todos los usuarios con rol ESTUDIANTE
            List<User> usuariosEstudiantes = userRepository.findByRole(com.voice.model.Role.ESTUDIANTE);
            int sincronizados = 0;
            
            for (User user : usuariosEstudiantes) {
                // Verificar si ya existe en la tabla estudiante
                if (!estudianteTablaRepository.existsByEmail(user.getEmail())) {
                    EstudianteTabla estudiante = new EstudianteTabla();
                    estudiante.setNombre(user.getNombre());
                    estudiante.setApellidoPaterno(user.getApellidoPaterno());
                    estudiante.setApellidoMaterno(user.getApellidoMaterno());
                    estudiante.setEmail(user.getEmail());
                    estudiante.setPassword(user.getPassword());
                    estudiante.setNacionalidad("México");
                    estudiante.setGenero("No especificado");
                    estudiante.setGrado("No especificado");
                    
                    estudianteTablaRepository.save(estudiante);
                    sincronizados++;
                }
            }
            
            return ResponseEntity.ok("Se sincronizaron " + sincronizados + " estudiantes faltantes");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error al sincronizar: " + e.getMessage());
        }
    }

    // DELETE - Eliminar estudiante (ADMIN)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteEstudiante(@PathVariable Long id) {
        if (!estudianteRepository.existsById(id)) {
            throw new ResourceNotFoundException("Estudiante no encontrado con id: " + id);
        }
        estudianteRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
} 