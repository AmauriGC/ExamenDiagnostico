# Gestor de Tareas Pendientes

## Descripción
Aplicación web CRUD para gestionar tareas pendientes. Permite crear, consultar, editar y eliminar tareas con campos de título, descripción, prioridad, estado y fecha de vencimiento.

## Tecnologías utilizadas

**Backend**
- Java 21
- Spring Boot 3.4.5
- Spring Data JPA
- Spring Validation (Bean Validation / Jakarta)
- MySQL 8
- Lombok

**Frontend**
- React 19
- Vite 8
- Axios (HTTP client con interceptores)
- SweetAlert2 (alertas)

## Funcionalidades
- Registrar nuevas tareas con título, descripción, prioridad, estado y fecha de vencimiento
- Consultar listado de tareas ordenadas por fecha de creación
- Editar tareas existentes
- Eliminar tareas con confirmación
- Validaciones reactivas por campo en el formulario
- Alertas de éxito y error con SweetAlert2
- Manejo global de excepciones en el backend con mensajes claros

## Instrucciones para ejecutar

### Requisitos previos
- Java 21
- Maven 3.9+
- Node.js 20+
- MySQL 8 corriendo en `localhost:3306`

### Base de datos
```sql
CREATE DATABASE IF NOT EXISTS diagnostico;
```

### Backend
```bash
cd diagnostico
./mvnw spring-boot:run
```
El servidor inicia en `http://localhost:8080`

### Frontend
```bash
cd front
npm install
npm run dev
```
La aplicación abre en `http://localhost:5173`

## Uso de IA
Este proyecto fue desarrollado con asistencia de **Claude (Anthropic)** mediante Claude Code. La IA fue utilizada para:
- Generar la estructura modular del proyecto
- Escribir la lógica de backend (entidad, repositorio, servicio, controlador)
- Implementar validaciones con patrones regex
- Crear los componentes React y los estilos CSS
- Configurar Axios con interceptores de respuesta

El desarrollador comprende y puede explicar el funcionamiento general del proyecto.
