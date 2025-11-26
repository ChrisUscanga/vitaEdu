package com.voice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResultadoEstudianteDTO {
    private Long idResultado;
    private Long estudianteId;
    private java.time.LocalDate fecha;
    private String nivelEstres;
    private Integer prediccionBinaria;
    private Double probabilidadEstresAlto;
    private Integer headache;
    private Integer bullying;
    private Integer futureCareerConcerns;
    private Integer extracurricularActivities;
} 