export const PATTERNS = {
  soloLetras: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
  titulo: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s.,\-_!?()]+$/,
  descripcion: /^[\w\s.,;:áéíóúÁÉÍÓÚñÑ!?()\-_"']*$/,
  fecha: /^\d{4}-\d{2}-\d{2}$/,
}

export const validarTitulo = (valor) => {
  if (!valor || valor.trim() === '') return 'El título es obligatorio'
  if (valor.trim().length < 3) return 'El título debe tener al menos 3 caracteres'
  if (valor.trim().length > 100) return 'El título no puede superar 100 caracteres'
  if (!PATTERNS.titulo.test(valor)) return 'El título contiene caracteres no permitidos'
  return null
}

export const validarDescripcion = (valor) => {
  if (!valor || valor.trim() === '') return null
  if (valor.length > 500) return 'La descripción no puede superar 500 caracteres'
  if (!PATTERNS.descripcion.test(valor)) return 'La descripción contiene caracteres no permitidos'
  return null
}

export const validarPrioridad = (valor) => {
  if (!valor) return 'La prioridad es obligatoria'
  const permitidas = ['ALTA', 'MEDIA', 'BAJA']
  if (!permitidas.includes(valor)) return 'Selecciona una prioridad válida'
  return null
}

export const validarEstado = (valor) => {
  if (!valor) return 'El estado es obligatorio'
  const permitidos = ['PENDIENTE', 'EN_PROGRESO', 'COMPLETADA']
  if (!permitidos.includes(valor)) return 'Selecciona un estado válido'
  return null
}

export const validarFechaVencimiento = (valor) => {
  if (!valor) return null
  if (!PATTERNS.fecha.test(valor)) return 'Formato de fecha inválido'
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  const fecha = new Date(valor + 'T00:00:00')
  if (fecha <= hoy) return 'La fecha de vencimiento debe ser futura'
  return null
}
