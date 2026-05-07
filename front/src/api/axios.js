import axios from 'axios'
import Swal from 'sweetalert2'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const mensaje = error.response?.data?.message || 'Error inesperado'

    const mensajesPorEstado = {
      404: `Recurso no encontrado: ${mensaje}`,
      409: `Conflicto: ${mensaje}`,
      422: `Validación: ${mensaje}`,
      500: 'Error interno del servidor. Intenta más tarde.',
    }

    const mensajeFinal = mensajesPorEstado[status] ?? mensaje

    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: mensajeFinal,
      confirmButtonColor: '#6366f1',
    })

    return Promise.reject(error)
  }
)

export default api
