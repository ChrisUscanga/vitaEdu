package com.voice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TestDTO {
    private Long idTest;
    private String titulo;
    private String subtitulo;
    private String descripcion;
    private String area;
    private String rangoEstres;
    private String rangoEdad;
    private String estado;
    private Map<String, Object> jsonTest;
    private Long colaboradorId;
    private Long universidadId;
} 