package com.voice.service.user;

import java.time.LocalDateTime;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.TimeZone;
import java.util.stream.Collectors;

import org.springframework.dao.DataAccessException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import com.voice.model.User;
import com.voice.model.EstudianteTabla;
import com.voice.model.Universidad;
import com.voice.model.Area;
import com.voice.model.Role;
import com.voice.model.token.Token;
import com.voice.repository.UserRepository;
import com.voice.repository.EstudianteTablaRepository;
import com.voice.repository.UniversidadRepository;
import com.voice.repository.AreaRepository;
import com.voice.repository.TokenRepository;
import com.voice.security.CustomUserDetails;
import com.voice.security.JwtService;
import com.voice.dto.UserDTO;
import com.voice.dto.UserAuthDTO;
import com.voice.dto.UserDetailsDTO;
import com.voice.dto.AuthResponse;
import com.voice.dto.Response;
import com.voice.exception.NotFoundException;
import com.voice.exception.ExistsException;
import com.voice.exception.DatabaseException;
import com.voice.exception.ForbiddenException;
import com.voice.exception.BadRequestException;
import com.voice.exception.InternalServerErrorException;
import com.voice.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final EstudianteTablaRepository estudianteTablaRepository;
    private final UniversidadRepository universidadRepository;
    private final AreaRepository areaRepository;
    private final TokenRepository tokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    /**
     * Verifica si existe un usuario con el correo electrónico proporcionado.
     */
    public boolean existsUserByEmail(String email) {
        try {
            return userRepository.existsByEmail(email);
        } catch (DataAccessException e) {
            throw new DatabaseException("Error al verificar la existencia del usuario: " + e.getMessage(), e);
        }
    }

    /**
     * Crea un nuevo usuario en el sistema.
     */
    @Transactional
    public Response createUser(UserDTO userDTO, MultipartFile profileImage, String baseUrl) {
        try {
            validateUserDTO(userDTO);

            if (existsUserByEmail(userDTO.getEmail())) {
                throw new ExistsException("El correo electrónico '" + userDTO.getEmail() + "' ya está registrado en el sistema.");
            }

            User user = convertUserToEntity(userDTO);
            user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
            // Asignar rol por defecto como ESTUDIANTE si no se especifica
            if (userDTO.getRole() != null) {
                user.setRole(userDTO.getRole());
            } else {
                user.setRole(Role.ESTUDIANTE);
            }

            userRepository.save(user);

            // Si el usuario es un estudiante, crear también el registro en la tabla estudiante
            if (user.getRole() == Role.ESTUDIANTE) {
                createEstudianteRecord(user, userDTO);
            }

            return new Response("Éxito", "Registro exitoso. Por favor, verifica tu correo electrónico para activar tu cuenta.");
        } catch (ExistsException | BadRequestException e) {
            throw e;
        } catch (DataAccessException e) {
            throw new DatabaseException("Error al crear el usuario en la base de datos: " + e.getMessage(), e);
        } catch (Exception e) {
            throw new InternalServerErrorException("Error inesperado al crear el usuario: " + e.getMessage(), e);
        }
    }

    /**
     * Autentica a un usuario en el sistema.
     */
    public AuthResponse authenticate(UserAuthDTO request) {
        try {
            // Validación de campos
            validateAuthRequest(request);

            // Buscar usuario
            User user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new NotFoundException(
                            "No existe una cuenta registrada con el correo electrónico '" + request.getEmail() + "'."));

            // Validar estado de la cuenta
            validateUserAccount(user);

            // Validar contraseña
            if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                throw new BadRequestException("La contraseña proporcionada es incorrecta. Por favor, inténtelo de nuevo.");
            }

            // Generar token y devolver respuesta
            String accessToken = jwtService.generateAccessToken(user);
            revokeAllTokenByUser(user);
            saveUserToken(accessToken, user);

            return AuthResponse.builder()
                    .token(accessToken)
                    .message("Inicio de sesión exitoso")
                    .user(user)
                    .build();

        } catch (NotFoundException | BadRequestException | ForbiddenException e) {
            throw e;
        } catch (DataAccessException e) {
            throw new DatabaseException("Error en la base de datos durante la autenticación: " + e.getMessage(), e);
        } catch (Exception e) {
            throw new InternalServerErrorException("Error inesperado durante la autenticación: " + e.getMessage(), e);
        }
    }

    /**
     * Obtiene los detalles del usuario autenticado actualmente.
     */
    public UserDetailsDTO getCurrentUserDetails() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

            if (authentication == null || !(authentication.getPrincipal() instanceof CustomUserDetails)) {
                throw new NotFoundException("No hay una sesión de usuario activa. Por favor, inicie sesión nuevamente.");
            }

            CustomUserDetails customUserDetails = (CustomUserDetails) authentication.getPrincipal();
            User user = customUserDetails.getUser();

            UserDetailsDTO response = new UserDetailsDTO();
            response.setFullName(user.getNombre());
            response.setEmail(user.getEmail());

            return response;
        } catch (NotFoundException e) {
            throw e;
        } catch (Exception e) {
            throw new InternalServerErrorException("Error al obtener los detalles del usuario: " + e.getMessage(), e);
        }
    }

    /**
     * Busca un usuario por correo electrónico.
     */
    public User findByEmail(String email) {
        try {
            if (!StringUtils.hasText(email)) {
                throw new BadRequestException("El correo electrónico no puede estar vacío.");
            }
            return userRepository.findByEmail(email)
                    .orElseThrow(() -> new NotFoundException("No existe un usuario registrado con el correo electrónico '" + email + "'."));
        } catch (NotFoundException | BadRequestException e) {
            throw e;
        } catch (DataAccessException e) {
            throw new DatabaseException("Error al buscar el usuario por correo electrónico: " + e.getMessage(), e);
        } catch (Exception e) {
            throw new InternalServerErrorException("Error inesperado al buscar el usuario: " + e.getMessage(), e);
        }
    }

    /**
     * Convierte un objeto User a UserDTO.
     */
    public UserDTO convertUserToDTO(User user) {
        if (user == null) {
            throw new BadRequestException("No se puede convertir un usuario nulo a DTO.");
        }
        UserDTO userDTO = new UserDTO();
        userDTO.setIdUser(user.getId());
        userDTO.setName(user.getNombre());
        userDTO.setNombre(user.getNombre()); // Para compatibilidad
        userDTO.setEmail(user.getEmail());
        userDTO.setRole(user.getRole());
        // No incluimos la contraseña por seguridad
        return userDTO;
    }

    /**
     * Convierte un objeto UserDTO a User.
     */
    private User convertUserToEntity(UserDTO userDTO) {
        if (userDTO == null) {
            throw new BadRequestException("No se puede convertir un DTO nulo a entidad.");
        }
        User user = new User();
        user.setId(userDTO.getIdUser());
        // Usar nombre si está disponible, sino usar name
        if (StringUtils.hasText(userDTO.getNombre())) {
            user.setNombre(userDTO.getNombre());
        } else {
            user.setNombre(userDTO.getName());
        }
        user.setEmail(userDTO.getEmail());
        user.setPassword(userDTO.getPassword());
        return user;
    }

    /**
     * Revoca todos los tokens válidos de un usuario.
     */
    private void revokeAllTokenByUser(User user) {
        try {
            List<Token> validTokens = tokenRepository.findAllValidTokensByUser(user.getId());
            if (!validTokens.isEmpty()) {
                validTokens.forEach(t -> t.setLoggedOut(true));
                tokenRepository.saveAll(validTokens);
            }
        } catch (DataAccessException e) {
            throw new DatabaseException("Error al revocar los tokens del usuario: " + e.getMessage(), e);
        }
    }

    /**
     * Calcula la fecha de expiración para un token.
     */
    private LocalDateTime calculateExpireDate() {
        try {
            TimeZone mexicoTimeZone = TimeZone.getTimeZone("America/Mexico_City");
            Calendar calendar = Calendar.getInstance(mexicoTimeZone);
            calendar.setTime(new Date());
            calendar.add(Calendar.MINUTE, 10);
            return LocalDateTime.ofInstant(calendar.toInstant(), mexicoTimeZone.toZoneId());
        } catch (Exception e) {
            throw new InternalServerErrorException("Error al calcular la fecha de expiración del token: " + e.getMessage(), e);
        }
    }

    /**
     * Guarda un token de acceso para un usuario.
     */
    private void saveUserToken(String accessToken, User user) {
        try {
            List<Token> loggedOutTokens = tokenRepository.findByUserId(user.getId());
            tokenRepository.deleteAll(loggedOutTokens);
            
            Token token = new Token();
            token.setAccessToken(accessToken);
            token.setLoggedOut(false);
            token.setExpirationToken(calculateExpireDate());
            token.setCreatedDateTime(LocalDateTime.now());
            token.setUser(user);
            tokenRepository.save(token);
        } catch (DataAccessException e) {
            throw new DatabaseException("Error al guardar el token del usuario: " + e.getMessage(), e);
        }
    }

    /**
     * Valida los datos de entrada para la creación de usuario.
     */
    private void validateUserDTO(UserDTO userDTO) {
        if (userDTO == null) {
            throw new BadRequestException("Los datos del usuario no pueden estar vacíos.");
        }
        // Validar que al menos uno de los campos de nombre esté presente
        if (!StringUtils.hasText(userDTO.getName()) && !StringUtils.hasText(userDTO.getNombre())) {
            throw new BadRequestException("El nombre del usuario es obligatorio.");
        }
        if (!StringUtils.hasText(userDTO.getEmail())) {
            throw new BadRequestException("El correo electrónico es obligatorio.");
        }
        if (!StringUtils.hasText(userDTO.getPassword())) {
            throw new BadRequestException("La contraseña es obligatoria.");
        }
    }

    /**
     * Valida los datos de entrada para la autenticación.
     */
    private void validateAuthRequest(UserAuthDTO request) {
        if (request == null) {
            throw new BadRequestException("Los datos de autenticación no pueden estar vacíos.");
        }
        if (!StringUtils.hasText(request.getEmail())) {
            throw new BadRequestException("El correo electrónico es obligatorio para iniciar sesión.");
        }
        if (!StringUtils.hasText(request.getPassword())) {
            throw new BadRequestException("La contraseña es obligatoria para iniciar sesión.");
        }
    }

    /**
     * Valida el estado de la cuenta del usuario.
     */
    private void validateUserAccount(User user) {
        if (!user.isEnabled()) {
            throw new ForbiddenException("La cuenta está deshabilitada. Por favor, contacte al administrador.");
        }
        if (!user.isAccountNonExpired()) {
            throw new ForbiddenException("La cuenta ha expirado. Por favor, contacte al administrador.");
        }
        if (!user.isAccountNonLocked()) {
            throw new ForbiddenException("La cuenta está bloqueada. Por favor, contacte al administrador.");
        }
        if (!user.isCredentialsNonExpired()) {
            throw new ForbiddenException("Las credenciales han expirado. Por favor, actualice su contraseña.");
        }
    }

    @Transactional(readOnly = true)
    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::convertUserToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public UserDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con id: " + id));
        return convertUserToDTO(user);
    }

    @Transactional
    public UserDTO updateUser(Long id, UserDTO userDTO) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con id: " + id));

        updateUserFromDTO(existingUser, userDTO);
        if (userDTO.getPassword() != null && !userDTO.getPassword().isEmpty()) {
            existingUser.setPassword(passwordEncoder.encode(userDTO.getPassword()));
        }

        User updatedUser = userRepository.save(existingUser);
        return convertUserToDTO(updatedUser);
    }

    @Transactional
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("Usuario no encontrado con id: " + id);
        }
        userRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public UserDTO getCurrentUser() {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();
        return convertUserToDTO(userDetails.getUser());
    }

    private void updateUserFromDTO(User user, UserDTO dto) {
        if (StringUtils.hasText(dto.getName())) {
            user.setNombre(dto.getName());
        }
        if (StringUtils.hasText(dto.getEmail())) {
            user.setEmail(dto.getEmail());
        }
        if (dto.getRole() != null) {
            user.setRole(dto.getRole());
        }
    }

    /**
     * Crea un registro en la tabla estudiante cuando se registra un usuario con rol ESTUDIANTE.
     */
    private void createEstudianteRecord(User user, UserDTO userDTO) {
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
            estudiante.setApellidoPaterno(userDTO.getApellidoPaterno() != null ? userDTO.getApellidoPaterno() : "");
            estudiante.setApellidoMaterno(userDTO.getApellidoMaterno() != null ? userDTO.getApellidoMaterno() : "");
            
            // Campos adicionales
            estudiante.setFechaNacimiento(userDTO.getFechaNacimiento());
            estudiante.setNacionalidad(userDTO.getNacionalidad() != null ? userDTO.getNacionalidad() : "México");
            estudiante.setGenero(userDTO.getGenero() != null ? userDTO.getGenero() : "No especificado");
            estudiante.setGrado(userDTO.getGrado() != null ? userDTO.getGrado() : "No especificado");
            
            // Universidad y área
            if (userDTO.getUniversidadId() != null) {
                Universidad universidad = universidadRepository.findById(userDTO.getUniversidadId()).orElse(null);
                estudiante.setUniversidad(universidad);
            }
            
            if (userDTO.getAreaId() != null) {
                Area area = areaRepository.findById(userDTO.getAreaId()).orElse(null);
                estudiante.setArea(area);
            }
            
            estudianteTablaRepository.save(estudiante);
        } catch (DataAccessException e) {
            throw new DatabaseException("Error al crear el registro en la tabla estudiante: " + e.getMessage(), e);
        } catch (Exception e) {
            throw new InternalServerErrorException("Error inesperado al crear el registro en la tabla estudiante: " + e.getMessage(), e);
        }
    }
}