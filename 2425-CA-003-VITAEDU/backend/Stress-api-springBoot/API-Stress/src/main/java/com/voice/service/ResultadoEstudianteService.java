package com.voice.service;

import com.voice.dto.ResultadoEstudianteDTO;
import com.voice.exception.ResourceNotFoundException;
import com.voice.model.ResultadoEstudiante;
import com.voice.model.Estudiante;
import com.voice.repository.ResultadoEstudianteRepository;
import com.voice.repository.EstudianteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ResultadoEstudianteService {

    @Autowired
    private ResultadoEstudianteRepository resultadoRepository;

    @Autowired
    private EstudianteRepository estudianteRepository;

    public List<ResultadoEstudianteDTO> getAllResultados() {
        return resultadoRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ResultadoEstudianteDTO getResultadoById(Long id) {
        ResultadoEstudiante resultado = resultadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resultado no encontrado con id: " + id));
        return convertToDTO(resultado);
    }

    public ResultadoEstudianteDTO createResultado(ResultadoEstudianteDTO resultadoDTO) {
        ResultadoEstudiante resultado = convertToEntity(resultadoDTO);
        ResultadoEstudiante savedResultado = resultadoRepository.save(resultado);
        return convertToDTO(savedResultado);
    }

    public ResultadoEstudianteDTO updateResultado(Long id, ResultadoEstudianteDTO resultadoDTO) {
        ResultadoEstudiante existingResultado = resultadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resultado no encontrado con id: " + id));
        
        updateResultadoFromDTO(existingResultado, resultadoDTO);
        ResultadoEstudiante updatedResultado = resultadoRepository.save(existingResultado);
        return convertToDTO(updatedResultado);
    }

    public void deleteResultado(Long id) {
        if (!resultadoRepository.existsById(id)) {
            throw new ResourceNotFoundException("Resultado no encontrado con id: " + id);
        }
        resultadoRepository.deleteById(id);
    }

    public List<ResultadoEstudianteDTO> getResultadosByEstudiante(Long estudianteId) {
        return resultadoRepository.findByEstudianteId(estudianteId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ResultadoEstudianteDTO getResultadoByEstudianteAndFecha(Long estudianteId, LocalDate fecha) {
        ResultadoEstudiante resultado = resultadoRepository.findByEstudianteIdAndFecha(estudianteId, fecha)
                .orElseThrow(() -> new ResourceNotFoundException("Resultado no encontrado para el estudiante y fecha especificados"));
        return convertToDTO(resultado);
    }

    public List<ResultadoEstudianteDTO> getResultadosByEstudianteAndFechaBetween(Long estudianteId, LocalDate fechaInicio, LocalDate fechaFin) {
        return resultadoRepository.findByEstudianteIdAndFechaBetween(estudianteId, fechaInicio, fechaFin).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private ResultadoEstudianteDTO convertToDTO(ResultadoEstudiante resultado) {
        ResultadoEstudianteDTO dto = new ResultadoEstudianteDTO();
        dto.setIdResultado(resultado.getIdResultado());
        dto.setEstudianteId(resultado.getEstudiante().getId());
        dto.setFecha(resultado.getFecha());
        dto.setNivelEstres(resultado.getNivelEstres());
        dto.setPrediccionBinaria(resultado.getPrediccionBinaria());
        dto.setProbabilidadEstresAlto(resultado.getProbabilidadEstresAlto());
        dto.setHeadache(resultado.getHeadache());
        dto.setBullying(resultado.getBullying());
        dto.setFutureCareerConcerns(resultado.getFutureCareerConcerns());
        dto.setExtracurricularActivities(resultado.getExtracurricularActivities());
        return dto;
    }

    private ResultadoEstudiante convertToEntity(ResultadoEstudianteDTO dto) {
        ResultadoEstudiante resultado = new ResultadoEstudiante();
        resultado.setFecha(dto.getFecha());
        resultado.setNivelEstres(dto.getNivelEstres());
        resultado.setPrediccionBinaria(dto.getPrediccionBinaria());
        resultado.setProbabilidadEstresAlto(dto.getProbabilidadEstresAlto());
        resultado.setHeadache(dto.getHeadache());
        resultado.setBullying(dto.getBullying());
        resultado.setFutureCareerConcerns(dto.getFutureCareerConcerns());
        resultado.setExtracurricularActivities(dto.getExtracurricularActivities());
        if (dto.getEstudianteId() != null) {
            Estudiante estudiante = estudianteRepository.findById(dto.getEstudianteId())
                    .orElseThrow(() -> new ResourceNotFoundException("Estudiante no encontrado"));
            resultado.setEstudiante(estudiante);
        }
        return resultado;
    }

    private void updateResultadoFromDTO(ResultadoEstudiante resultado, ResultadoEstudianteDTO dto) {
        if (dto.getFecha() != null) resultado.setFecha(dto.getFecha());
        if (dto.getNivelEstres() != null) resultado.setNivelEstres(dto.getNivelEstres());
        if (dto.getPrediccionBinaria() != null) resultado.setPrediccionBinaria(dto.getPrediccionBinaria());
        if (dto.getProbabilidadEstresAlto() != null) resultado.setProbabilidadEstresAlto(dto.getProbabilidadEstresAlto());
        if (dto.getHeadache() != null) resultado.setHeadache(dto.getHeadache());
        if (dto.getBullying() != null) resultado.setBullying(dto.getBullying());
        if (dto.getFutureCareerConcerns() != null) resultado.setFutureCareerConcerns(dto.getFutureCareerConcerns());
        if (dto.getExtracurricularActivities() != null) resultado.setExtracurricularActivities(dto.getExtracurricularActivities());
        if (dto.getEstudianteId() != null) {
            Estudiante estudiante = estudianteRepository.findById(dto.getEstudianteId())
                    .orElseThrow(() -> new ResourceNotFoundException("Estudiante no encontrado"));
            resultado.setEstudiante(estudiante);
        }
    }
} 