package com.voice.service;

import com.voice.dto.AuthResponse;
import com.voice.dto.UserAuthDTO;
import com.voice.dto.EstudianteRegistroDTO;
import com.voice.model.User;
import com.voice.model.EstudianteTabla;
import com.voice.model.Universidad;
import com.voice.model.Area;
import com.voice.repository.UserRepository;
import com.voice.repository.EstudianteTablaRepository;
import com.voice.repository.UniversidadRepository;
import com.voice.repository.AreaRepository;
import com.voice.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final EstudianteTablaRepository estudianteTablaRepository;
    private final UniversidadRepository universidadRepository;
    private final AreaRepository areaRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public AuthResponse register(UserAuthDTO request) {
        User user = new User();
        user.setNombre(request.getNombre());
        user.setApellidoPaterno(request.getApellidoPaterno());
        user.setApellidoMaterno(request.getApellidoMaterno());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole() != null ? request.getRole() : com.voice.model.Role.ESTUDIANTE);
        
        userRepository.save(user);
        
        // Si el usuario es un estudiante, crear también el registro en la tabla estudiante
        if (user.getRole() == com.voice.model.Role.ESTUDIANTE) {
            createEstudianteRecord(user, request);
        }
        
        var jwtToken = jwtService.generateToken(user);
        
        return AuthResponse.builder()
                .token(jwtToken)
                .user(user)
                .build();
    }

    @Transactional
    public AuthResponse registerEstudiante(EstudianteRegistroDTO request) {
        User user = new User();
        user.setNombre(request.getNombre());
        user.setApellidoPaterno(request.getApellidoPaterno());
        user.setApellidoMaterno(request.getApellidoMaterno());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(com.voice.model.Role.ESTUDIANTE);
        
        userRepository.save(user);
        
        // Crear el registro en la tabla estudiante con todos los campos
        createEstudianteRecordCompleto(user, request);
        
        var jwtToken = jwtService.generateToken(user);
        
        return AuthResponse.builder()
                .token(jwtToken)
                .user(user)
                .build();
    }

    /**
     * Crea un registro en la tabla estudiante cuando se registra un usuario con rol ESTUDIANTE.
     */
    private void createEstudianteRecord(User user, UserAuthDTO request) {
        try {
            // Verificar si ya existe un registro en la tabla estudiante
            if (estudianteTablaRepository.existsByEmail(user.getEmail())) {
                return; // Ya existe, no crear duplicado
            }

            EstudianteTabla estudiante = new EstudianteTabla();
            estudiante.setNombre(user.getNombre());
            estudiante.setEmail(user.getEmail());
            estudiante.setPassword(user.getPassword()); // Contraseña ya encriptada
            
            // Establecer valores por defecto para campos opcionales
            estudiante.setApellidoPaterno(request.getApellidoPaterno() != null ? request.getApellidoPaterno() : "");
            estudiante.setApellidoMaterno(request.getApellidoMaterno() != null ? request.getApellidoMaterno() : "");
            estudiante.setNacionalidad("México"); // Valor por defecto
            estudiante.setGenero("No especificado"); // Valor por defecto
            estudiante.setGrado("No especificado"); // Valor por defecto
            
            // Los campos universidad y area se pueden establecer más tarde
            
            estudianteTablaRepository.save(estudiante);
        } catch (Exception e) {
            // Log del error pero no fallar el registro principal
            System.err.println("Error al crear el registro en la tabla estudiante: " + e.getMessage());
        }
    }

    /**
     * Crea un registro completo en la tabla estudiante con todos los campos.
     */
    private void createEstudianteRecordCompleto(User user, EstudianteRegistroDTO request) {
        try {
            // Verificar si ya existe un registro en la tabla estudiante
            if (estudianteTablaRepository.existsByEmail(user.getEmail())) {
                return; // Ya existe, no crear duplicado
            }

            EstudianteTabla estudiante = new EstudianteTabla();
            estudiante.setNombre(user.getNombre());
            estudiante.setEmail(user.getEmail());
            estudiante.setPassword(user.getPassword()); // Contraseña ya encriptada
            
            // Campos básicos
            estudiante.setApellidoPaterno(request.getApellidoPaterno() != null ? request.getApellidoPaterno() : "");
            estudiante.setApellidoMaterno(request.getApellidoMaterno() != null ? request.getApellidoMaterno() : "");
            
            // Campos adicionales
            estudiante.setFechaNacimiento(request.getFechaNacimiento());
            estudiante.setNacionalidad(request.getNacionalidad() != null ? request.getNacionalidad() : "México");
            estudiante.setGenero(request.getGenero() != null ? request.getGenero() : "No especificado");
            estudiante.setGrado(request.getGrado() != null ? request.getGrado() : "No especificado");
            
            // Universidad y área
            if (request.getUniversidadId() != null) {
                Universidad universidad = universidadRepository.findById(request.getUniversidadId()).orElse(null);
                estudiante.setUniversidad(universidad);
            }
            
            if (request.getAreaId() != null) {
                Area area = areaRepository.findById(request.getAreaId()).orElse(null);
                estudiante.setArea(area);
            }
            
            estudianteTablaRepository.save(estudiante);
        } catch (Exception e) {
            // Log del error pero no fallar el registro principal
            System.err.println("Error al crear el registro completo en la tabla estudiante: " + e.getMessage());
        }
    }

    public AuthResponse authenticate(UserAuthDTO request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        
        var user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        var jwtToken = jwtService.generateToken(user);
        
        return AuthResponse.builder()
                .token(jwtToken)
                .user(user)
                .build();
    }
} 