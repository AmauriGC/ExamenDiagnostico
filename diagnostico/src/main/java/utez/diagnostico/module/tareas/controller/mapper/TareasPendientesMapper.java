package utez.diagnostico.module.tareas.controller.mapper;

import org.springframework.stereotype.Component;
import utez.diagnostico.module.tareas.controller.dto.TareaCreateDto;
import utez.diagnostico.module.tareas.controller.dto.TareaResponseDto;
import utez.diagnostico.module.tareas.controller.dto.TareaUpdateDto;
import utez.diagnostico.module.tareas.entity.TareasPendientes;

import java.util.List;

@Component
public class TareasPendientesMapper {

    public TareasPendientes toEntity(TareaCreateDto dto) {
        TareasPendientes tarea = new TareasPendientes();
        tarea.setTitulo(dto.getTitulo().trim());
        tarea.setDescripcion(dto.getDescripcion());
        tarea.setPrioridad(dto.getPrioridad());
        tarea.setEstado(dto.getEstado());
        tarea.setFechaVencimiento(dto.getFechaVencimiento());
        return tarea;
    }

    public void updateEntity(TareasPendientes tarea, TareaUpdateDto dto) {
        tarea.setTitulo(dto.getTitulo().trim());
        tarea.setDescripcion(dto.getDescripcion());
        tarea.setPrioridad(dto.getPrioridad());
        tarea.setEstado(dto.getEstado());
        tarea.setFechaVencimiento(dto.getFechaVencimiento());
    }

    public TareaResponseDto toResponseDto(TareasPendientes tarea) {
        TareaResponseDto dto = new TareaResponseDto();
        dto.setId(tarea.getId());
        dto.setTitulo(tarea.getTitulo());
        dto.setDescripcion(tarea.getDescripcion());
        dto.setPrioridad(tarea.getPrioridad());
        dto.setEstado(tarea.getEstado());
        dto.setFechaVencimiento(tarea.getFechaVencimiento());
        dto.setFechaCreacion(tarea.getFechaCreacion());
        return dto;
    }

    public List<TareaResponseDto> toResponseDtoList(List<TareasPendientes> tareas) {
        return tareas.stream().map(this::toResponseDto).toList();
    }
}
