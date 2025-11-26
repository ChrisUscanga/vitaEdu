package com.voice.service;

import com.voice.dto.RecomendacionDTO;
import com.voice.exception.ResourceNotFoundException;
import com.voice.model.Recomendacion;
import com.voice.model.Colaborador;
import com.voice.model.Universidad;
import com.voice.model.Area;
import com.voice.repository.RecomendacionRepository;
import com.voice.repository.ColaboradorRepository;
import com.voice.repository.UniversidadRepository;
import com.voice.repository.AreaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RecomendacionService {

    @Autowired
    private RecomendacionRepository recomendacionRepository;

    @Autowired
    private ColaboradorRepository colaboradorRepository;

    @Autowired
    private UniversidadRepository universidadRepository;

    @Autowired
    private AreaRepository areaRepository;

    public List<RecomendacionDTO> getAllRecomendaciones() {
        return recomendacionRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public RecomendacionDTO getRecomendacionById(Long id) {
        Recomendacion recomendacion = recomendacionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada con id: " + id));
        return convertToDTO(recomendacion);
    }

    public RecomendacionDTO createRecomendacion(RecomendacionDTO recomendacionDTO) {
        Recomendacion recomendacion = convertToEntity(recomendacionDTO);
        Recomendacion savedRecomendacion = recomendacionRepository.save(recomendacion);
        return convertToDTO(savedRecomendacion);
    }

    public RecomendacionDTO updateRecomendacion(Long id, RecomendacionDTO recomendacionDTO) {
        Recomendacion existingRecomendacion = recomendacionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada con id: " + id));
        
        updateRecomendacionFromDTO(existingRecomendacion, recomendacionDTO);
        Recomendacion updatedRecomendacion = recomendacionRepository.save(existingRecomendacion);
        return convertToDTO(updatedRecomendacion);
    }

    public void deleteRecomendacion(Long id) {
        if (!recomendacionRepository.existsById(id)) {
            throw new ResourceNotFoundException("Recomendación no encontrada con id: " + id);
        }
        recomendacionRepository.deleteById(id);
    }

    public List<RecomendacionDTO> getRecomendacionesByUniversidad(Long universidadId) {
        return recomendacionRepository.findByUniversidadId(universidadId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<RecomendacionDTO> getRecomendacionesByColaborador(Long colaboradorId) {
        return recomendacionRepository.findByColaboradorId(colaboradorId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<RecomendacionDTO> getRecomendacionesByArea(Long areaId) {
        return recomendacionRepository.findByAreaId(areaId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private RecomendacionDTO convertToDTO(Recomendacion recomendacion) {
        RecomendacionDTO dto = new RecomendacionDTO();
        dto.setIdRecomendacion(recomendacion.getIdRecomendacion());
        dto.setTitulo(recomendacion.getTitulo());
        dto.setSubtitulo(recomendacion.getSubtitulo());
        dto.setRecomendacion(recomendacion.getRecomendacion());
        dto.setEstado(recomendacion.getEstado());
        if (recomendacion.getColaborador() != null) {
            dto.setColaboradorId(recomendacion.getColaborador().getId());
        }
        if (recomendacion.getUniversidad() != null) {
            dto.setUniversidadId(recomendacion.getUniversidad().getId());
        }
        if (recomendacion.getArea() != null) {
            dto.setAreaId(recomendacion.getArea().getId());
        }
        return dto;
    }

    private Recomendacion convertToEntity(RecomendacionDTO dto) {
        Recomendacion recomendacion = new Recomendacion();
        recomendacion.setTitulo(dto.getTitulo());
        recomendacion.setSubtitulo(dto.getSubtitulo());
        recomendacion.setRecomendacion(dto.getRecomendacion());
        recomendacion.setEstado(dto.getEstado());
        
        if (dto.getColaboradorId() != null) {
            Colaborador colaborador = colaboradorRepository.findById(dto.getColaboradorId())
                    .orElseThrow(() -> new ResourceNotFoundException("Colaborador no encontrado"));
            recomendacion.setColaborador(colaborador);
        }
        
        if (dto.getUniversidadId() != null) {
            Universidad universidad = universidadRepository.findById(dto.getUniversidadId())
                    .orElseThrow(() -> new ResourceNotFoundException("Universidad no encontrada"));
            recomendacion.setUniversidad(universidad);
        }
        
        if (dto.getAreaId() != null) {
            Area area = areaRepository.findById(dto.getAreaId())
                    .orElseThrow(() -> new ResourceNotFoundException("Área no encontrada"));
            recomendacion.setArea(area);
        }
        
        return recomendacion;
    }

    private void updateRecomendacionFromDTO(Recomendacion recomendacion, RecomendacionDTO dto) {
        if (dto.getTitulo() != null) recomendacion.setTitulo(dto.getTitulo());
        if (dto.getSubtitulo() != null) recomendacion.setSubtitulo(dto.getSubtitulo());
        if (dto.getRecomendacion() != null) recomendacion.setRecomendacion(dto.getRecomendacion());
        if (dto.getEstado() != null) recomendacion.setEstado(dto.getEstado());
        
        if (dto.getColaboradorId() != null) {
            Colaborador colaborador = colaboradorRepository.findById(dto.getColaboradorId())
                    .orElseThrow(() -> new ResourceNotFoundException("Colaborador no encontrado"));
            recomendacion.setColaborador(colaborador);
        }
        
        if (dto.getUniversidadId() != null) {
            Universidad universidad = universidadRepository.findById(dto.getUniversidadId())
                    .orElseThrow(() -> new ResourceNotFoundException("Universidad no encontrada"));
            recomendacion.setUniversidad(universidad);
        }
        
        if (dto.getAreaId() != null) {
            Area area = areaRepository.findById(dto.getAreaId())
                    .orElseThrow(() -> new ResourceNotFoundException("Área no encontrada"));
            recomendacion.setArea(area);
        }
    }
} 