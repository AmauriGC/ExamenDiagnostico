package utez.diagnostico.module.tareas.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import utez.diagnostico.module.tareas.entity.TareasPendientes;

import java.util.List;

public interface TareasPendientesRepository extends JpaRepository<TareasPendientes, Long> {

    List<TareasPendientes> findAllByOrderByFechaCreacionDesc();

    boolean existsByTituloIgnoreCase(String titulo);

    boolean existsByTituloIgnoreCaseAndIdNot(String titulo, Long id);
}
