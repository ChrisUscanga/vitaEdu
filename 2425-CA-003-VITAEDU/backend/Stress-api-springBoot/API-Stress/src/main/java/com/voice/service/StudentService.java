package com.voice.service;

import com.voice.dto.StudentRegistrationDTO;
import com.voice.dto.Response;
import com.voice.model.Estudiante;
import com.voice.model.Universidad;
import com.voice.model.Area;
import com.voice.repository.EstudianteRepository;
import com.voice.repository.UniversidadRepository;
import com.voice.repository.AreaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final EstudianteRepository estudianteRepository;
    private final UniversidadRepository universidadRepository;
    private final AreaRepository areaRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public Response registerStudent(StudentRegistrationDTO studentDTO) {
        if (estudianteRepository.existsByEmail(studentDTO.getEmail())) {
            return new Response("Error", "El email ya está registrado");
        }

        Estudiante estudiante = new Estudiante();
        estudiante.setNombre(studentDTO.getNombre());
        estudiante.setApellidoPaterno(studentDTO.getApellidoPaterno());
        estudiante.setApellidoMaterno(studentDTO.getApellidoMaterno());
        estudiante.setFechaNacimiento(studentDTO.getFechaNacimiento());
        estudiante.setNacionalidad(studentDTO.getNacionalidad());
        estudiante.setGenero(studentDTO.getGenero());
        
        Universidad universidad = universidadRepository.findByNombre(studentDTO.getUniversidad())
            .orElseThrow(() -> new RuntimeException("Universidad no encontrada"));
        estudiante.setUniversidad(universidad);
        
        Area area = areaRepository.findByNombre(studentDTO.getArea())
            .orElseThrow(() -> new RuntimeException("Área no encontrada"));
        estudiante.setArea(area);
        
        estudiante.setGrado(studentDTO.getGrado());
        estudiante.setEmail(studentDTO.getEmail());
        estudiante.setPassword(passwordEncoder.encode(studentDTO.getPassword()));

        estudianteRepository.save(estudiante);
        return new Response("Éxito", "Estudiante registrado correctamente");
    }

    public List<Estudiante> getAllStudents() {
        return estudianteRepository.findAll();
    }

    public Estudiante getStudentById(Long id) {
        return estudianteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Estudiante no encontrado"));
    }

    @Transactional
    public Estudiante updateStudent(Long id, Estudiante studentDetails) {
        Estudiante estudiante = getStudentById(id);
        estudiante.setNombre(studentDetails.getNombre());
        estudiante.setApellidoPaterno(studentDetails.getApellidoPaterno());
        estudiante.setApellidoMaterno(studentDetails.getApellidoMaterno());
        estudiante.setEmail(studentDetails.getEmail());
        estudiante.setFechaNacimiento(studentDetails.getFechaNacimiento());
        estudiante.setNacionalidad(studentDetails.getNacionalidad());
        estudiante.setGenero(studentDetails.getGenero());
        estudiante.setUniversidad(studentDetails.getUniversidad());
        estudiante.setArea(studentDetails.getArea());
        estudiante.setGrado(studentDetails.getGrado());
        return estudianteRepository.save(estudiante);
    }

    @Transactional
    public void deleteStudent(Long id) {
        Estudiante estudiante = getStudentById(id);
        estudianteRepository.delete(estudiante);
    }
} 