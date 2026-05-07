const PRIORIDAD_BADGE = {
  ALTA: { label: 'Alta', clase: 'badge-alta' },
  MEDIA: { label: 'Media', clase: 'badge-media' },
  BAJA: { label: 'Baja', clase: 'badge-baja' },
}

const ESTADO_BADGE = {
  PENDIENTE: { label: 'Pendiente', clase: 'badge-pendiente' },
  EN_PROGRESO: { label: 'En progreso', clase: 'badge-progreso' },
  COMPLETADA: { label: 'Completada', clase: 'badge-completada' },
}

export default function TareaCard({ tarea, onEditar, onEliminar }) {
  const prioridad = PRIORIDAD_BADGE[tarea.prioridad] ?? { label: tarea.prioridad, clase: '' }
  const estado = ESTADO_BADGE[tarea.estado] ?? { label: tarea.estado, clase: '' }

  return (
    <div className="tarea-card">
      <div className="card-header">
        <h3 className="card-titulo">{tarea.titulo}</h3>
        <div className="card-badges">
          <span className={`badge ${prioridad.clase}`}>{prioridad.label}</span>
          <span className={`badge ${estado.clase}`}>{estado.label}</span>
        </div>
      </div>

      {tarea.descripcion && (
        <p className="card-descripcion">{tarea.descripcion}</p>
      )}

      <div className="card-meta">
        {tarea.fechaVencimiento && (
          <span className="meta-item">
            <span className="meta-icon">📅</span>
            Vence: {tarea.fechaVencimiento}
          </span>
        )}
        <span className="meta-item">
          <span className="meta-icon">🕐</span>
          {new Date(tarea.fechaCreacion).toLocaleDateString('es-MX')}
        </span>
      </div>

      <div className="card-actions">
        <button className="btn-editar" onClick={() => onEditar(tarea)}>
          Editar
        </button>
        <button className="btn-eliminar" onClick={() => onEliminar(tarea.id)}>
          Eliminar
        </button>
      </div>
    </div>
  )
}
