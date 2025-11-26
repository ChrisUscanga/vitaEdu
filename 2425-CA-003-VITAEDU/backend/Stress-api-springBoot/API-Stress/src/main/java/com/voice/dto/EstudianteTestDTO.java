package com.voice.dto;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.Map;

@Data
public class EstudianteTestDTO {
    private Long id;
    private LocalDateTime fechaAsignacion;
    private Long estudianteId;
    private Long testId;
    private Map<String, Object> jsonPreguntas;
    private String resultado;
    private TestDTO test; // Información expandida del test
} 