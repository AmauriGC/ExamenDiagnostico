import TareaCard from './TareaCard'

export default function TareaList({ tareas, onEditar, onEliminar, cargando }) {
  if (cargando) {
    return (
      <div className="estado-info">
        <div className="spinner" />
        <p>Cargando tareas...</p>
      </div>
    )
  }

  if (tareas.length === 0) {
    return (
      <div className="estado-info vacio">
        <span className="vacio-icon">📋</span>
        <p>No hay tareas registradas. ¡Crea una!</p>
      </div>
    )
  }

  return (
    <div className="tareas-grid">
      {tareas.map((tarea) => (
        <TareaCard
          key={tarea.id}
          tarea={tarea}
          onEditar={onEditar}
          onEliminar={onEliminar}
        />
      ))}
    </div>
  )
}
