# 📋 API de Tareas - Arquitectura Hexagonal

API REST profesional para gestión de tareas construida con **Arquitectura Hexagonal (Ports & Adapters)**, implementando patrones de diseño limpios, autenticación JWT y sistema de roles.

## 🏗️ Arquitectura

Este proyecto implementa **Arquitectura Hexagonal** siguiendo los principios de:
- ✅ Separación de responsabilidades
- ✅ Inversión de dependencias
- ✅ Independencia de frameworks
- ✅ Testabilidad
- ✅ Mantenibilidad

### Estructura del Proyecto

```
ArquLimpia_labo/
├── src/
│   ├── domain/                    # Núcleo del negocio (sin dependencias externas)
│   │   ├── entities/              # Entidades del dominio
│   │   ├── repositories/          # Interfaces/contratos
│   │   └── use-cases/             # Casos de uso (lógica de negocio)
│   │
│   ├── infrastructure/            # Implementaciones técnicas
│   │   ├── persistence/           # Repositorios (Memoria/MongoDB)
│   │   ├── auth/                  # Servicios de autenticación
│   │   └── web/                   # API REST (Express)
│   │       ├── controllers/       # Controladores HTTP
│   │       ├── routes/            # Definición de rutas
│   │       └── middlewares/       # Middlewares
│   │
│   └── config/                    # Configuración
│
├── server.js                      # Punto de entrada + DI
└── package.json
```

## 🚀 Características

- ✅ **CRUD completo de tareas** (Crear, Listar, Filtrar, Editar, Completar, Eliminar)
- ✅ **Gestión de usuarios** (Registro, Login, Listar, Eliminar)
- ✅ **Autenticación JWT** con tokens seguros
- ✅ **Sistema de roles** (admin/usuario)
- ✅ **Validación de datos** con express-validator
- ✅ **Encriptación de contraseñas** con bcrypt
- ✅ **Manejo de errores centralizado**
- ✅ **Repositorios intercambiables** (Memoria/MongoDB)
- ✅ **Inyección de dependencias**

## 📦 Instalación

### Prerrequisitos

- Node.js >= 14.x
- npm >= 6.x

### Pasos

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd ArquLimpia_labo
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env con tus valores (opcional, ya viene configurado para desarrollo)
```

4. **Iniciar el servidor**
```bash
# Modo desarrollo (con auto-restart)
npm run dev

# Modo producción
npm start
```

El servidor estará disponible en `http://localhost:3001`

## 🔧 Configuración

Edita el archivo `.env` para personalizar:

```env
# Servidor
PORT=3001
NODE_ENV=development

# JWT
JWT_SECRET=tu_clave_secreta_aqui
JWT_EXPIRES_IN=24h

# Base de datos (por defecto usa memoria)
USAR_MONGODB=false
MONGODB_URI=mongodb://localhost:27017/tareas_db
```

## 📚 Documentación de la API

### Base URL
```
http://localhost:3001
```

### Health Check
```http
GET /health
```

---

## 👥 Endpoints de Usuarios

### 1. Registrar Usuario
```http
POST /api/usuarios/registro
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "123456",
  "rol": "usuario"  // opcional: "usuario" o "admin"
}
```

**Respuesta exitosa (201):**
```json
{
  "mensaje": "Usuario registrado exitosamente",
  "usuario": {
    "id": "uuid",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "rol": "usuario",
    "fechaCreacion": "2025-11-29T..."
  }
}
```

### 2. Login
```http
POST /api/usuarios/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "123456"
}
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usuario": {
    "id": "uuid",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "rol": "usuario"
  }
}
```

> ⚠️ **Importante:** Guarda el `token` para usarlo en las siguientes peticiones.

### 3. Listar Usuarios (Solo Admin)
```http
GET /api/usuarios
Authorization: Bearer <tu_token_jwt>
```

**Respuesta exitosa (200):**
```json
{
  "total": 2,
  "usuarios": [
    {
      "id": "uuid",
      "nombre": "Admin",
      "email": "admin@example.com",
      "rol": "admin"
    },
    {
      "id": "uuid",
      "nombre": "Juan Pérez",
      "email": "juan@example.com",
      "rol": "usuario"
    }
  ]
}
```

### 4. Eliminar Usuario (Solo Admin)
```http
DELETE /api/usuarios/:id
Authorization: Bearer <tu_token_jwt>
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Usuario eliminado exitosamente"
}
```

---

## ✅ Endpoints de Tareas

> **Todas las rutas de tareas requieren autenticación** (header `Authorization: Bearer <token>`)

### 1. Crear Tarea
```http
POST /api/tareas
Authorization: Bearer <tu_token_jwt>
Content-Type: application/json

{
  "titulo": "Estudiar arquitectura hexagonal"
}
```

**Respuesta exitosa (201):**
```json
{
  "mensaje": "Tarea creada exitosamente",
  "tarea": {
    "id": "uuid",
    "titulo": "Estudiar arquitectura hexagonal",
    "estado": "pendiente",
    "usuarioId": "uuid",
    "fechaCreacion": "2025-11-29T..."
  }
}
```

### 2. Listar Tareas
```http
GET /api/tareas
Authorization: Bearer <tu_token_jwt>
```

**Respuesta exitosa (200):**
```json
{
  "total": 2,
  "tareas": [
    {
      "id": "uuid",
      "titulo": "Estudiar arquitectura hexagonal",
      "estado": "pendiente",
      "usuarioId": "uuid",
      "fechaCreacion": "2025-11-29T..."
    },
    {
      "id": "uuid",
      "titulo": "Hacer ejercicios",
      "estado": "completada",
      "usuarioId": "uuid",
      "fechaCreacion": "2025-11-29T..."
    }
  ]
}
```

> **Nota:** Los usuarios normales solo ven sus propias tareas. Los admin pueden ver todas.

### 3. Filtrar Tareas por Estado
```http
GET /api/tareas?estado=pendiente
Authorization: Bearer <tu_token_jwt>
```

**Valores válidos para `estado`:** `pendiente`, `completada`

### 4. Buscar Tareas por Título
```http
GET /api/tareas?busqueda=arquitectura
Authorization: Bearer <tu_token_jwt>
```

### 5. Completar Tarea
```http
PATCH /api/tareas/:id/completar
Authorization: Bearer <tu_token_jwt>
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Tarea completada exitosamente",
  "tarea": {
    "id": "uuid",
    "titulo": "Estudiar arquitectura hexagonal",
    "estado": "completada",
    "usuarioId": "uuid",
    "fechaCreacion": "2025-11-29T..."
  }
}
```

### 6. Editar Tarea
```http
PUT /api/tareas/:id
Authorization: Bearer <tu_token_jwt>
Content-Type: application/json

{
  "titulo": "Estudiar arquitectura hexagonal avanzada"
}
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Tarea editada exitosamente",
  "tarea": {
    "id": "uuid",
    "titulo": "Estudiar arquitectura hexagonal avanzada",
    "estado": "pendiente",
    "usuarioId": "uuid",
    "fechaCreacion": "2025-11-29T..."
  }
}
```

### 7. Eliminar Tarea
```http
DELETE /api/tareas/:id
Authorization: Bearer <tu_token_jwt>
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Tarea eliminada exitosamente"
}
```

---

## 🧪 Pruebas con Postman

### Flujo completo de pruebas

#### 1. Registrar un usuario admin
```http
POST http://localhost:3001/api/usuarios/registro
Content-Type: application/json

{
  "nombre": "Admin",
  "email": "admin@test.com",
  "password": "admin123",
  "rol": "admin"
}
```

#### 2. Login para obtener el token
```http
POST http://localhost:3001/api/usuarios/login
Content-Type: application/json

{
  "email": "admin@test.com",
  "password": "admin123"
}
```

**→ Copia el `token` de la respuesta**

#### 3. Crear una tarea
```http
POST http://localhost:3001/api/tareas
Authorization: Bearer <PEGA_TU_TOKEN_AQUI>
Content-Type: application/json

{
  "titulo": "Mi primera tarea"
}
```

#### 4. Listar tareas
```http
GET http://localhost:3001/api/tareas
Authorization: Bearer <TU_TOKEN>
```

#### 5. Completar la tarea
```http
PATCH http://localhost:3001/api/tareas/<ID_DE_LA_TAREA>/completar
Authorization: Bearer <TU_TOKEN>
```

#### 6. Filtrar tareas pendientes
```http
GET http://localhost:3001/api/tareas?estado=pendiente
Authorization: Bearer <TU_TOKEN>
```

---

## 🔒 Autenticación y Autorización

### Sistema de Roles

- **`usuario`**: Puede gestionar solo sus propias tareas
- **`admin`**: Puede gestionar todas las tareas y usuarios

### Uso del Token JWT

Después del login, incluye el token en todas las peticiones protegidas:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Permisos por Endpoint

| Endpoint | Usuario | Admin |
|----------|---------|-------|
| POST /api/usuarios/registro | ✅ | ✅ |
| POST /api/usuarios/login | ✅ | ✅ |
| GET /api/usuarios | ❌ | ✅ |
| DELETE /api/usuarios/:id | ❌ | ✅ |
| POST /api/tareas | ✅ | ✅ |
| GET /api/tareas | ✅ (propias) | ✅ (todas) |
| PATCH /api/tareas/:id/completar | ✅ (propias) | ✅ (todas) |
| PUT /api/tareas/:id | ✅ (propias) | ✅ (todas) |
| DELETE /api/tareas/:id | ✅ (propias) | ✅ (todas) |

---

## 🐛 Manejo de Errores

La API retorna errores en formato consistente:

```json
{
  "error": "Descripción del error",
  "detalles": ["Error 1", "Error 2"]  // opcional
}
```

### Códigos de Estado HTTP

- `200` - Éxito
- `201` - Creado exitosamente
- `400` - Error de validación
- `401` - No autenticado (token inválido o faltante)
- `403` - No autorizado (sin permisos)
- `404` - Recurso no encontrado
- `500` - Error interno del servidor

---

## 📖 Conceptos de Arquitectura Hexagonal

### Capas

1. **Domain (Dominio)**: Lógica de negocio pura
   - Entidades: Modelos con reglas de negocio
   - Casos de uso: Orquestación de la lógica
   - Repositorios: Interfaces (contratos)

2. **Infrastructure (Infraestructura)**: Detalles técnicos
   - Implementaciones de repositorios
   - Frameworks (Express)
   - Servicios externos (JWT, bcrypt)

### Principios Aplicados

- **Inversión de Dependencias**: El dominio define interfaces, la infraestructura las implementa
- **Inyección de Dependencias**: Ensamblaje en `server.js`
- **Separación de Responsabilidades**: Cada capa tiene un propósito claro
- **Independencia de Frameworks**: El dominio no conoce Express

---

## 🛠️ Scripts Disponibles

```bash
# Iniciar servidor en modo producción
npm start

# Iniciar servidor en modo desarrollo (auto-restart)
npm run dev
```

---

## 🔮 Próximas Mejoras

- [ ] Implementación de repositorios MongoDB
- [ ] Tests unitarios y de integración
- [ ] Paginación en listados
- [ ] Documentación con Swagger
- [ ] Rate limiting
- [ ] Logs con Winston
- [ ] Caché con Redis
- [ ] Dockerización

---

## 👨‍💻 Desarrollo

### Agregar un nuevo caso de uso

1. Crear el caso de uso en `src/domain/use-cases/`
2. Inyectarlo en `server.js`
3. Agregarlo al controlador correspondiente
4. Definir la ruta en `src/infrastructure/web/routes/`

### Cambiar de repositorio en Memoria a MongoDB

1. Implementar repositorios en `src/infrastructure/persistence/mongodb/`
2. Cambiar en `.env`: `USAR_MONGODB=true`
3. Modificar `server.js` para usar los repositorios de MongoDB

---

## 📝 Licencia

Este proyecto es de código abierto para fines educativos.

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crea un Pull Request

---

## 📧 Contacto

Para preguntas o sugerencias sobre este proyecto de arquitectura hexagonal, no dudes en abrir un issue.

---

**¡Disfruta explorando la Arquitectura Hexagonal! 🎉**
