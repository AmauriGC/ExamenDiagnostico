import { useState, useEffect } from 'react'
import {
  validarTitulo,
  validarDescripcion,
  validarPrioridad,
  validarEstado,
  validarFechaVencimiento,
} from '../../patterns/patterns'

const ESTADO_INICIAL = {
  titulo: '',
  descripcion: '',
  prioridad: '',
  estado: '',
  fechaVencimiento: '',
}

const ERRORES_INICIAL = {
  titulo: null,
  descripcion: null,
  prioridad: null,
  estado: null,
  fechaVencimiento: null,
}

const validadores = {
  titulo: validarTitulo,
  descripcion: validarDescripcion,
  prioridad: validarPrioridad,
  estado: validarEstado,
  fechaVencimiento: validarFechaVencimiento,
}

export default function TareaForm({ tareaEditar, onSubmit, onCancelar }) {
  const [form, setForm] = useState(ESTADO_INICIAL)
  const [errores, setErrores] = useState(ERRORES_INICIAL)

  useEffect(() => {
    if (tareaEditar) {
      setForm({
        titulo: tareaEditar.titulo || '',
        descripcion: tareaEditar.descripcion || '',
        prioridad: tareaEditar.prioridad || '',
        estado: tareaEditar.estado || '',
        fechaVencimiento: tareaEditar.fechaVencimiento || '',
      })
    } else {
      setForm(ESTADO_INICIAL)
    }
    setErrores(ERRORES_INICIAL)
  }, [tareaEditar])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    const error = validadores[name]?.(value)
    setErrores((prev) => ({ ...prev, [name]: error }))
  }

  const validarTodo = () => {
    const nuevosErrores = {}
    Object.keys(validadores).forEach((campo) => {
      nuevosErrores[campo] = validadores[campo](form[campo])
    })
    setErrores(nuevosErrores)
    return Object.values(nuevosErrores).every((e) => e === null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validarTodo()) return
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="tarea-form" noValidate>
      <div className="form-group">
        <label htmlFor="titulo">Título *</label>
        <input
          id="titulo"
          name="titulo"
          value={form.titulo}
          onChange={handleChange}
          placeholder="Nombre de la tarea"
          className={errores.titulo ? 'input-error' : ''}
        />
        {errores.titulo && <span className="error-msg">{errores.titulo}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="descripcion">Descripción</label>
        <textarea
          id="descripcion"
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          placeholder="Descripción opcional"
          rows={3}
          className={errores.descripcion ? 'input-error' : ''}
        />
        {errores.descripcion && <span className="error-msg">{errores.descripcion}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="prioridad">Prioridad *</label>
          <select
            id="prioridad"
            name="prioridad"
            value={form.prioridad}
            onChange={handleChange}
            className={errores.prioridad ? 'input-error' : ''}
          >
            <option value="">Seleccionar...</option>
            <option value="ALTA">Alta</option>
            <option value="MEDIA">Media</option>
            <option value="BAJA">Baja</option>
          </select>
          {errores.prioridad && <span className="error-msg">{errores.prioridad}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="estado">Estado *</label>
          <select
            id="estado"
            name="estado"
            value={form.estado}
            onChange={handleChange}
            className={errores.estado ? 'input-error' : ''}
          >
            <option value="">Seleccionar...</option>
            <option value="PENDIENTE">Pendiente</option>
            <option value="EN_PROGRESO">En progreso</option>
            <option value="COMPLETADA">Completada</option>
          </select>
          {errores.estado && <span className="error-msg">{errores.estado}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="fechaVencimiento">Fecha de vencimiento</label>
        <input
          type="date"
          id="fechaVencimiento"
          name="fechaVencimiento"
          value={form.fechaVencimiento}
          onChange={handleChange}
          className={errores.fechaVencimiento ? 'input-error' : ''}
        />
        {errores.fechaVencimiento && <span className="error-msg">{errores.fechaVencimiento}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {tareaEditar ? 'Actualizar' : 'Crear tarea'}
        </button>
        {tareaEditar && (
          <button type="button" className="btn-secondary" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
