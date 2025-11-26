package com.voice.service;

import com.voice.dto.EstudiantePerfilDTO;
import com.voice.model.EstudianteTabla;
import com.voice.repository.EstudianteTablaRepository;
import com.voice.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Period;

@Service
@RequiredArgsConstructor
public class EstudiantePerfilService {

    private final EstudianteTablaRepository estudianteTablaRepository;

    /**
     * Obtiene el perfil completo del estudiante por email
     */
    public EstudiantePerfilDTO getPerfilCompleto(String email) {
        EstudianteTabla estudiante = estudianteTablaRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Perfil de estudiante no encontrado"));

        return convertirAEstudiantePerfilDTO(estudiante);
    }

    /**
     * Convierte EstudianteTabla a EstudiantePerfilDTO con información completa
     */
    private EstudiantePerfilDTO convertirAEstudiantePerfilDTO(EstudianteTabla estudiante) {
        EstudiantePerfilDTO dto = EstudiantePerfilDTO.builder()
                .idEstudiante(estudiante.getIdEstudiante())
                .nombre(estudiante.getNombre())
                .apellidoPaterno(estudiante.getApellidoPaterno())
                .apellidoMaterno(estudiante.getApellidoMaterno())
                .fechaNacimiento(estudiante.getFechaNacimiento())
                .nacionalidad(estudiante.getNacionalidad())
                .genero(estudiante.getGenero())
                .grado(estudiante.getGrado())
                .email(estudiante.getEmail())
                .fechaRegistro(estudiante.getFechaRegistro())
                .universidad(estudiante.getUniversidad())
                .area(estudiante.getArea())
                .build();

        // Calcular nombre completo
        StringBuilder nombreCompleto = new StringBuilder();
        if (estudiante.getNombre() != null && !estudiante.getNombre().trim().isEmpty()) {
            nombreCompleto.append(estudiante.getNombre());
        }
        if (estudiante.getApellidoPaterno() != null && !estudiante.getApellidoPaterno().trim().isEmpty()) {
            if (nombreCompleto.length() > 0) nombreCompleto.append(" ");
            nombreCompleto.append(estudiante.getApellidoPaterno());
        }
        if (estudiante.getApellidoMaterno() != null && !estudiante.getApellidoMaterno().trim().isEmpty()) {
            if (nombreCompleto.length() > 0) nombreCompleto.append(" ");
            nombreCompleto.append(estudiante.getApellidoMaterno());
        }
        dto.setNombreCompleto(nombreCompleto.toString());

        // Calcular edad si hay fecha de nacimiento
        if (estudiante.getFechaNacimiento() != null) {
            LocalDate fechaNacimiento = estudiante.getFechaNacimiento();
            LocalDate fechaActual = LocalDate.now();
            Period periodo = Period.between(fechaNacimiento, fechaActual);
            dto.setEdad(periodo.getYears());
        }

        // Obtener nombres de universidad y área
        if (estudiante.getUniversidad() != null) {
            dto.setUniversidadNombre(estudiante.getUniversidad().getNombre());
        }
        if (estudiante.getArea() != null) {
            dto.setAreaNombre(estudiante.getArea().getNombre());
        }

        return dto;
    }
} 