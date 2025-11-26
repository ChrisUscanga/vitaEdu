package com.voice.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
@Entity
@DiscriminatorValue("COLABORADOR")
public class Colaborador extends User {
    private String especialidad;
    private String cedula;
    private Integer edad;

    @ManyToOne
    @JoinColumn(name = "universidad_id")
    private Universidad universidad;
} 