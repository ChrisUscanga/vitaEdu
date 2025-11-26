package com.voice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EstudianteRegistroDTO {
    
    @NotBlank(message = "El nombre es obligatorio")
    private String nombre;
    
    @NotBlank(message = "El apellido paterno es obligatorio")
    private String apellidoPaterno;
    
    @NotBlank(message = "El apellido materno es obligatorio")
    private String apellidoMaterno;
    
    @NotBlank(message = "El email es obligatorio")
    @Email(message = "El formato del email no es válido")
    private String email;
    
    @NotBlank(message = "La contraseña es obligatoria")
    private String password;
    
    @NotNull(message = "La fecha de nacimiento es obligatoria")
    private LocalDate fechaNacimiento;
    
    @NotBlank(message = "La nacionalidad es obligatoria")
    private String nacionalidad;
    
    @NotBlank(message = "El género es obligatorio")
    private String genero;
    
    @NotBlank(message = "El grado es obligatorio")
    private String grado;
    
    @NotNull(message = "El ID de la universidad es obligatorio")
    private Long universidadId;
    
    @NotNull(message = "El ID del área es obligatorio")
    private Long areaId;
} 