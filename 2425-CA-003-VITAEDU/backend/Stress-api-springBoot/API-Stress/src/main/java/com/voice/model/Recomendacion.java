package com.voice.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "recomendacion")
public class Recomendacion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_recomendacion")
    private Long idRecomendacion;

    @Column(name = "titulo", nullable = false, length = 200)
    private String titulo;

    @Column(name = "subtitulo", length = 200)
    private String subtitulo;

    @Column(name = "recomendacion", nullable = false, columnDefinition = "TEXT")
    private String recomendacion;

    @Column(name = "estado", length = 50)
    private String estado;

    @Column(name = "fecha")
    private LocalDateTime fecha;

    @ManyToOne
    @JoinColumn(name = "id_colaborador")
    private Colaborador colaborador;

    @ManyToOne
    @JoinColumn(name = "id_universidad")
    private Universidad universidad;

    @ManyToOne
    @JoinColumn(name = "id_area")
    private Area area;

    @PrePersist
    protected void onCreate() {
        fecha = LocalDateTime.now();
    }
} 