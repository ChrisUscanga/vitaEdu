package com.voice.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.voice.dto.UserDTO;
import com.voice.dto.UserAuthDTO;
import com.voice.dto.UserDetailsDTO;
import com.voice.dto.AuthResponse;
import com.voice.dto.Response;
import com.voice.service.user.UserService;
import com.voice.dto.LoginRequest;
import com.voice.service.AuthService;
import com.voice.model.User;
import com.voice.model.user.RoleEnum;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/v1/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private AuthService authService;

    /**
     * Registra un nuevo usuario en el sistema.
     * 
     * @param userDTO Datos del usuario a registrar
     * @param profileImage Imagen de perfil del usuario (opcional)
     * @param request Objeto HttpServletRequest para obtener la URL base
     * @return Respuesta con mensaje de éxito
     */
    @PostMapping("/register")
    public ResponseEntity<Response> registerUser(
            @Valid @RequestBody UserDTO userDTO,
            @RequestParam(required = false) MultipartFile profileImage,
            HttpServletRequest request) {
        String baseUrl = request.getRequestURL().toString().replace(request.getRequestURI(), "");
        Response response = userService.createUser(userDTO, profileImage, baseUrl);
        return ResponseEntity.ok(response);
    }

    /**
     * Autentica a un usuario en el sistema.
     * 
     * @param authRequest Datos de autenticación (email y contraseña)
     * @return Respuesta con token de acceso y datos del usuario
     */
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> authenticateUser(@Valid @RequestBody UserAuthDTO authRequest) {
        AuthResponse response = userService.authenticate(authRequest);
        return ResponseEntity.ok(response);
    }

    /**
     * Autentica a un usuario en el sistema.
     * 
     * @param authRequest Datos de autenticación (email y contraseña)
     * @return Respuesta con token de acceso y datos del usuario
     */
    @PostMapping("/login/colaboradores")
    public ResponseEntity<AuthResponse> loginColaboradores(@RequestBody LoginRequest request) {
        // Usar el método authenticate, que espera un UserAuthDTO
        com.voice.dto.UserAuthDTO authDTO = new com.voice.dto.UserAuthDTO();
        authDTO.setEmail(request.getEmail());
        authDTO.setPassword(request.getPassword());
        AuthResponse response = authService.authenticate(authDTO);
        if (response.getUser() != null && response.getUser().getRole() != null) {
            com.voice.model.Role rol = response.getUser().getRole();
            if (rol == com.voice.model.Role.ESTUDIANTE) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "No tienes acceso");
            }
        }
        return ResponseEntity.ok(response);
    }

    /**
     * Obtiene los detalles del usuario autenticado actualmente.
     * 
     * @return Detalles del usuario autenticado
     */
    @GetMapping("/me")
    public ResponseEntity<UserDetailsDTO> getCurrentUser() {
        UserDetailsDTO userDetails = userService.getCurrentUserDetails();
        return ResponseEntity.ok(userDetails);
    }

    /**
     * Lista todos los usuarios (solo para debugging - ADMIN)
     * 
     * @return Lista de todos los usuarios
     */
    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        List<UserDTO> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    /**
     * Busca un usuario por email (solo para debugging - ADMIN)
     * 
     * @param email Email del usuario a buscar
     * @return Usuario encontrado
     */
    @GetMapping("/search")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<User> getUserByEmail(@RequestParam String email) {
        User user = userService.findByEmail(email);
        return ResponseEntity.ok(user);
    }

    /**
     * Verifica si un email existe en el sistema (público)
     * 
     * @param email Email a verificar
     * @return Respuesta indicando si existe o no
     */
    @GetMapping("/check-email")
    public ResponseEntity<Map<String, Object>> checkEmailExists(@RequestParam String email) {
        boolean exists = userService.existsUserByEmail(email);
        Map<String, Object> response = new HashMap<>();
        response.put("email", email);
        response.put("exists", exists);
        return ResponseEntity.ok(response);
    }
} 