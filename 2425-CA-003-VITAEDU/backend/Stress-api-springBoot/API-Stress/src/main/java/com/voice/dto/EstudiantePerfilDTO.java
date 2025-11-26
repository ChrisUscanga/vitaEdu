package com.voice.dto;

import com.voice.model.Area;
import com.voice.model.Universidad;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class EstudiantePerfilDTO {
    private Long idEstudiante;
    private String nombre;
    private String apellidoPaterno;
    private String apellidoMaterno;
    private LocalDate fechaNacimiento;
    private String nacionalidad;
    private String genero;
    private String grado;
    private String email;
    private LocalDateTime fechaRegistro;
    private Universidad universidad;
    private Area area;
    
    // Campos adicionales para información completa
    private String nombreCompleto;
    private Integer edad;
    private String universidadNombre;
    private String areaNombre;
} 