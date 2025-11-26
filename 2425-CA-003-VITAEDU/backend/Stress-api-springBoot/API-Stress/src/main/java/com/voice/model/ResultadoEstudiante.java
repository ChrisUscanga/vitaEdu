package com.voice.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "resultado_estudiante")
public class ResultadoEstudiante {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_resultado")
    private Long idResultado;

    @ManyToOne
    @JoinColumn(name = "id_estudiante")
    private Estudiante estudiante;

    @Column(name = "fecha", nullable = false)
    private LocalDate fecha;

    @Column(name = "nivel_estres")
    private String nivelEstres;

    @Column(name = "prediccion_binaria")
    private Integer prediccionBinaria;

    @Column(name = "probabilidad_estres_alto")
    private Double probabilidadEstresAlto;

    @Column(name = "headache")
    private Integer headache;

    @Column(name = "bullying")
    private Integer bullying;

    @Column(name = "future_career_concerns")
    private Integer futureCareerConcerns;

    @Column(name = "extracurricular_activities")
    private Integer extracurricularActivities;
} 