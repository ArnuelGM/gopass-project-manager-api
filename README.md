# GoPass Project Management System

Core de la aplicación GoPass Project Management System para la gestión de proyectos y tareas, diseñado bajo principios de escalabilidad y código limpio.

## Tecnología y Arquitectura
- **Framework:** NestJS (Node.js)
- **Lenguaje:** TypeScript
- **Base de Datos:** PostgreSQL
- **ORM:** TypeORM

### Arquitectura
El proyecto sigue una Arquitectura Hexagonal organizada por Módulos. Esto garantiza:

- **Desacoplamiento:** La lógica de negocio es independiente de la base de datos y de los protocolos de transporte.
- **Mantenibilidad:** Cada módulo (Projects, Tasks) encapsula su propia lógica, controladores y servicios.
- **Escalabilidad:** Facilidad para añadir nuevas funcionalidades o cambiar proveedores externos sin afectar el núcleo del sistema.

## Configuración e Instalación

### 1. Requisitos Previos
- Node.js
- Docker y Docker Compose (opcional)
- PostgreSQL (si no usas Docker)

### 2. Base de Datos
Si deseas levantar una instancia rápida de PostgreSQL con la configuración predefinida:
```bash
docker-compose up -d
```
Este paso es opcional si ya cuentas con un servidor de PostgreSQL local o en la nube.

### 3. Variables de Entorno:
Crea un archivo .env en la raíz del proyecto basándote en el siguiente ejemplo:
```bash
DB_HOST=
DB_PORT=
DB_USERNAME=
DB_PASSWORD=
DB_NAME=
```

### 4. Ejecución
   ```bash
   # Instalar dependencias
   pnpm i

   # Iniciar en modo desarrollo
   pnpm start:dev
   ```

## Endpoints de la API
La API cuenta con dos conjuntos de endpoints:

### Gestión de Proyectos (/projects)
Permite la administración de las entidades de alto nivel que agrupan tareas.

- `GET /projects` Obtiene todos los proyectos.
- `GET /projects/:id` Detalle de un proyecto específico.
- `POST /projects` Crea un nuevo proyecto.
- `PATCH /projects/:id` Actualiza datos del proyecto (Nombre/Descripción).
- `DELETE /projects/:id` Elimina un proyecto y su cascada de tareas.

### Gestión de Tareas (/tasks)
Controla el ciclo de vida de las unidades de trabajo dentro de cada proyecto.

- `GET /tasks/project/:projectId` Lista todas las tareas vinculadas a un proyecto.
- `GET /tasks/:id` Obtiene el detalle completo de una tarea (incluyendo metadatos de creación y finalización).
- `POST /tasks` Crea una tarea (requiere projectId).
- `PATCH /tasks/:id` Actualiza propiedades (Título, Descripción, Prioridad, Estado, Fecha de finalización).
- `DELETE /tasks/:id` Elimina una tarea de forma permanente.

---
> Desarrollado por Arnuel Gutiérrez Menco 2026/04/29