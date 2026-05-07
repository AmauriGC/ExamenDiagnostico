package utez.diagnostico.module.tareas.service;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import utez.diagnostico.exceptions.globalexception.BusinessException;
import utez.diagnostico.module.tareas.controller.dto.TareaCreateDto;
import utez.diagnostico.module.tareas.controller.dto.TareaResponseDto;
import utez.diagnostico.module.tareas.controller.dto.TareaUpdateDto;
import utez.diagnostico.module.tareas.controller.mapper.TareasPendientesMapper;
import utez.diagnostico.module.tareas.entity.TareasPendientes;
import utez.diagnostico.module.tareas.repository.TareasPendientesRepository;
import utez.diagnostico.response.apiresponse.ApiResponse;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class TareasPendientesService {

    private final TareasPendientesRepository tareasRepository;
    private final TareasPendientesMapper tareasMapper;

    @Transactional(readOnly = true)
    public ApiResponse<List<TareaResponseDto>> findAll() {
        List<TareasPendientes> tareas = tareasRepository.findAllByOrderByFechaCreacionDesc();
        return ApiResponse.ok("Tareas obtenidas correctamente", tareasMapper.toResponseDtoList(tareas));
    }

    @Transactional(readOnly = true)
    public ApiResponse<TareaResponseDto> findById(Long id) {
        TareasPendientes tarea = findTareaOrThrow(id);
        return ApiResponse.ok("Tarea obtenida correctamente", tareasMapper.toResponseDto(tarea));
    }

    public ApiResponse<TareaResponseDto> save(TareaCreateDto dto) {
        validateTituloUnico(dto.getTitulo(), null);
        TareasPendientes tarea = tareasMapper.toEntity(dto);
        TareasPendientes guardada = tareasRepository.save(tarea);
        return ApiResponse.created("Tarea creada correctamente", tareasMapper.toResponseDto(guardada));
    }

    public ApiResponse<TareaResponseDto> update(TareaUpdateDto dto) {
        TareasPendientes tarea = findTareaOrThrow(dto.getId());
        validateTituloUnico(dto.getTitulo(), dto.getId());
        tareasMapper.updateEntity(tarea, dto);
        TareasPendientes actualizada = tareasRepository.save(tarea);
        return ApiResponse.ok("Tarea actualizada correctamente", tareasMapper.toResponseDto(actualizada));
    }

    public ApiResponse<Void> delete(Long id) {
        findTareaOrThrow(id);
        tareasRepository.deleteById(id);
        return ApiResponse.ok("Tarea eliminada correctamente");
    }

    private TareasPendientes findTareaOrThrow(Long id) {
        return tareasRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Tarea no encontrada con id: " + id, HttpStatus.NOT_FOUND));
    }

    private void validateTituloUnico(String titulo, Long idExcluir) {
        boolean existe = (idExcluir == null)
                ? tareasRepository.existsByTituloIgnoreCase(titulo)
                : tareasRepository.existsByTituloIgnoreCaseAndIdNot(titulo, idExcluir);

        if (existe) {
            throw new BusinessException("Ya existe una tarea con el título: " + titulo, HttpStatus.CONFLICT);
        }
    }
}
