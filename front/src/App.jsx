import { useState, useEffect, useCallback } from 'react'
import Swal from 'sweetalert2'
import api from './api/axios'
import TareaForm from './components/tareas/TareaForm'
import TareaList from './components/tareas/TareaList'
import './App.css'

export default function App() {
  const [tareas, setTareas] = useState([])
  const [tareaEditar, setTareaEditar] = useState(null)
  const [cargando, setCargando] = useState(false)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  const cargarTareas = useCallback(async () => {
    setCargando(true)
    try {
      const { data } = await api.get('/tareas')
      setTareas(data.data ?? [])
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargarTareas()
  }, [cargarTareas])

  const handleCrear = async (form) => {
    await api.post('/tareas', form)
    await Swal.fire({
      icon: 'success',
      title: '¡Creada!',
      text: 'La tarea fue creada exitosamente.',
      confirmButtonColor: '#6366f1',
      timer: 2000,
      showConfirmButton: false,
    })
    setMostrarFormulario(false)
    cargarTareas()
  }

  const handleActualizar = async (form) => {
    await api.put('/tareas', { ...form, id: tareaEditar.id })
    await Swal.fire({
      icon: 'success',
      title: '¡Actualizada!',
      text: 'La tarea fue actualizada.',
      confirmButtonColor: '#6366f1',
      timer: 2000,
      showConfirmButton: false,
    })
    setTareaEditar(null)
    cargarTareas()
  }

  const handleEliminar = async (id) => {
    const resultado = await Swal.fire({
      icon: 'warning',
      title: '¿Eliminar tarea?',
      text: 'Esta acción no se puede deshacer.',
      showCancelButton: true,
      confirmButtonText: 'Eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
    })

    if (!resultado.isConfirmed) return

    await api.delete(`/tareas/${id}`)
    await Swal.fire({
      icon: 'success',
      title: 'Eliminada',
      text: 'La tarea fue eliminada.',
      confirmButtonColor: '#6366f1',
      timer: 1500,
      showConfirmButton: false,
    })
    cargarTareas()
  }

  const handleEditar = (tarea) => {
    setTareaEditar(tarea)
    setMostrarFormulario(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelarEdicion = () => {
    setTareaEditar(null)
  }

  const toggleFormulario = () => {
    setMostrarFormulario((prev) => !prev)
    setTareaEditar(null)
  }

  const modoEdicion = tareaEditar !== null

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <div className="header-title">
            <span className="header-icon">✅</span>
            <h1>Gestor de Tareas</h1>
          </div>
          <p className="header-subtitle">Organiza y controla tus tareas pendientes</p>
        </div>
      </header>

      <main className="app-main">
        {modoEdicion && (
          <section className="form-section">
            <h2 className="section-title">Editar tarea</h2>
            <TareaForm
              tareaEditar={tareaEditar}
              onSubmit={handleActualizar}
              onCancelar={handleCancelarEdicion}
            />
          </section>
        )}

        {!modoEdicion && (
          <section className="form-section">
            <div className="section-header">
              <h2 className="section-title">
                {mostrarFormulario ? 'Nueva tarea' : 'Tareas'}
              </h2>
              <button className="btn-toggle" onClick={toggleFormulario}>
                {mostrarFormulario ? '✕ Cerrar' : '+ Nueva tarea'}
              </button>
            </div>
            {mostrarFormulario && (
              <TareaForm onSubmit={handleCrear} onCancelar={() => setMostrarFormulario(false)} />
            )}
          </section>
        )}

        <section className="list-section">
          <div className="section-header">
            <h2 className="section-title">
              Listado <span className="badge-count">{tareas.length}</span>
            </h2>
          </div>
          <TareaList
            tareas={tareas}
            onEditar={handleEditar}
            onEliminar={handleEliminar}
            cargando={cargando}
          />
        </section>
      </main>
    </div>
  )
}
