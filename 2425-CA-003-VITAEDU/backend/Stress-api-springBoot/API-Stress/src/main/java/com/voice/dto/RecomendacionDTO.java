package com.voice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RecomendacionDTO {
    private Long idRecomendacion;
    private String titulo;
    private String subtitulo;
    private String recomendacion;
    private String estado;
    private Long colaboradorId;
    private Long universidadId;
    private Long areaId;
} 