# API REST - Arquitectura Hexagonal y RBAC

Sistema backend desarrollado con Node.js, TypeScript, Express y MongoDB bajo los principios de Arquitectura Hexagonal, incorporando Control de Acceso Basado en Roles y módulos de gestión para clientes, proveedores y empleados.

## Integrantes

| # | Nombre |
|---|-----------------|
| 1 | Yosias Arteaga |
| 2 | Luis Bracho  |
| 3 | Jobthony Martinez |
| 4 | Ramses Leal |

## Tecnologías utilizadas

* Node.js y TypeScript
* Express
* MongoDB y Mongoose
* JSON Web Tokens (JWT) y bcryptjs
* Joi y dotenv

## Estructura del proyecto

El código fuente se encuentra dentro de `src/` dividido en una carpeta transversal (`common`) y los dominios funcionales dentro de `core/`:

```text
src/
├── common/             # Configuración, manejo de errores, seguridad y utilidades compartidas
└── core/
    ├── auth/           # Registro e inicio de sesión con generación de JWT
    ├── user/           # Gestión de usuarios y asignación de roles
    ├── role/           # Gestión de roles y asignación de permisos
    ├── permission/     # Gestión de permisos del sistema
    ├── customer/       # Módulo de clientes
    ├── supplier/       # Módulo de proveedores
    └── employee/       # Módulo de empleados
```

Cada módulo dentro de `core/` mantiene la separación estricta en tres capas:
* **domain:** Entidades, Value Objects e interfaces de repositorio (puertos).
* **application:** Casos de uso, DTOs de entrada, comandos y objetos de respuesta.
* **infrastructure:** Controladores, definición de rutas HTTP y adaptadores de persistencia en MongoDB.

## Modelo RBAC en MongoDB

El control de acceso se estructura mediante tres colecciones principales relacionadas por referencias:
* **users:** Almacena los datos del usuario junto con las referencias a sus roles asignados (`roles`).
* **roles:** Define los roles del sistema y vincula los permisos asociados a cada uno (`permissions`).
* **permissions:** Registra los permisos granulares disponibles.

## Requisitos previos

* Node.js (v18 o superior)
* MongoDB en ejecución (local, mediante `docker-compose.yml` o MongoDB Atlas)

## Instalación y configuración

1. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```

2. Crear un archivo `.env` en la raíz del proyecto a partir de `.env.template`:
   ```env
   PORT=4000
   JWT_SECRET=your-jwt-secret161616161616
   SALT_ROUND=10
   MONGO_URI="mongodb://root:example@localhost:27017/"
   MONGO_DB_NAME="hexagono"
   ```

3. Ejecutar el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

## Endpoints principales

### Autenticación (Públicos)
* `POST /auth/sign-up` — Registro de usuario.
* `POST /auth/sign-in` — Inicio de sesión y obtención del token JWT.

### Recursos protegidos
Todas las rutas siguientes requieren el encabezado `Authorization: Bearer <token>`:

* **Usuarios:** `GET`, `POST`, `PUT`, `DELETE` en `/users` y `/users/:id`
* **Roles:** `GET`, `POST`, `PUT`, `DELETE` en `/roles` y `/roles/:id`
* **Permisos:** `GET`, `POST`, `PUT`, `DELETE` en `/permissions` y `/permissions/:id`
* **Clientes:** `GET`, `POST`, `PUT`, `DELETE` en `/customers` y `/customers/:id`
* **Proveedores:** `GET`, `POST`, `PUT`, `DELETE` en `/suppliers` y `/suppliers/:id`
* **Empleados:** `GET`, `POST`, `PUT`, `DELETE` en `/employees` y `/employees/:id`