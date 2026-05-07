package utez.diagnostico.module.tareas.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import utez.diagnostico.module.tareas.controller.dto.TareaCreateDto;
import utez.diagnostico.module.tareas.controller.dto.TareaResponseDto;
import utez.diagnostico.module.tareas.controller.dto.TareaUpdateDto;
import utez.diagnostico.module.tareas.service.TareasPendientesService;
import utez.diagnostico.response.apiresponse.ApiResponse;

import java.util.List;

@RestController
@RequestMapping("/api/tareas")
@RequiredArgsConstructor
public class TareasPendientesController {

    private final TareasPendientesService tareasService;

    @GetMapping
    public ApiResponse<List<TareaResponseDto>> getAll() {
        return tareasService.findAll();
    }

    @GetMapping("/{id}")
    public ApiResponse<TareaResponseDto> getById(@PathVariable Long id) {
        return tareasService.findById(id);
    }

    @PostMapping
    public ApiResponse<TareaResponseDto> create(@Valid @RequestBody TareaCreateDto dto) {
        return tareasService.save(dto);
    }

    @PutMapping
    public ApiResponse<TareaResponseDto> update(@Valid @RequestBody TareaUpdateDto dto) {
        return tareasService.update(dto);
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        return tareasService.delete(id);
    }
}
