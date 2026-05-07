package utez.diagnostico.module.tareas.controller.dto;

import lombok.Getter;
import lombok.Setter;
import utez.diagnostico.module.tareas.entity.TareasPendientes;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
public class TareaResponseDto {

    private Long id;
    private String titulo;
    private String descripcion;
    private TareasPendientes.Prioridad prioridad;
    private TareasPendientes.Estado estado;
    private LocalDate fechaVencimiento;
    private LocalDateTime fechaCreacion;
}
