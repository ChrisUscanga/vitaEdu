package com.voice.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import java.time.LocalDate;

@Data
@EqualsAndHashCode(callSuper = true)
@Entity
@DiscriminatorValue("ESTUDIANTE")
public class Estudiante extends User {
    @Column(name = "fecha_nacimiento")
    private LocalDate fechaNacimiento;
    
    private String nacionalidad;
    private String genero;
    private String grado;

    @ManyToOne
    @JoinColumn(name = "id_universidad")
    private Universidad universidad;

    @ManyToOne
    @JoinColumn(name = "id_area")
    private Area area;
} 