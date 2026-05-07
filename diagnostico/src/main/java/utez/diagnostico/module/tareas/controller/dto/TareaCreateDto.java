package utez.diagnostico.module.tareas.controller.dto;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;
import utez.diagnostico.module.tareas.entity.TareasPendientes;

import java.time.LocalDate;

@Getter
@Setter
public class TareaCreateDto {

    @NotBlank(message = "El título es obligatorio")
    @Size(min = 3, max = 100, message = "El título debe tener entre 3 y 100 caracteres")
    @Pattern(regexp = "^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\\s.,\\-_!?()]+$", message = "El título contiene caracteres no permitidos")
    private String titulo;

    @Size(max = 500, message = "La descripción no puede superar 500 caracteres")
    @Pattern(regexp = "^[\\w\\s.,;:áéíóúÁÉÍÓÚñÑ!?()\\-_\"']*$", message = "La descripción contiene caracteres no permitidos")
    private String descripcion;

    @NotNull(message = "La prioridad es obligatoria")
    private TareasPendientes.Prioridad prioridad;

    @NotNull(message = "El estado es obligatorio")
    private TareasPendientes.Estado estado;

    @Future(message = "La fecha de vencimiento debe ser una fecha futura")
    private LocalDate fechaVencimiento;
}
