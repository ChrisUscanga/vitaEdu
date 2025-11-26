package com.voice.dto;

import com.voice.model.Role;
import lombok.Data;

@Data
public class RegisterRequest {
    private String nombre;
    private String apellidoPaterno;
    private String apellidoMaterno;
    private String email;
    private String password;
    private Role role;
    
    // Campos específicos para Colaborador
    private String especialidad;
    private String cedula;
    private Integer edad;
    private Long universidadId;
    
    // Campos específicos para Estudiante
    private String nacionalidad;
    private String genero;
    private String grado;
    private Long areaId;
} 