# 🏗️ ARQUITECTURA HEXAGONAL - TODO APP
## Documentación Completa del Proyecto

---

## 📚 ÍNDICE
1. [Qué es Arquitectura Hexagonal](#qué-es-arquitectura-hexagonal)
2. [Estructura del Proyecto](#estructura-del-proyecto)
3. [Capas y Responsabilidades](#capas-y-responsabilidades)
4. [Flujo de Datos](#flujo-de-datos)
5. [Mejoras Implementadas](#mejoras-implementadas)
6. [Endpoints de la API](#endpoints-de-la-api)
7. [Base de Datos](#base-de-datos)
8. [Guía de Deployment](#guía-de-deployment)

---

## 🎯 QUÉ ES ARQUITECTURA HEXAGONAL

### Concepto
También conocida como **"Ports & Adapters"**, separa la lógica de negocio del resto del sistema.

### Principios:
1. **El dominio es el centro**: La lógica de negocio no depende de nada externo
2. **Inversión de dependencias**: Las capas externas dependen del dominio, no al revés
3. **Puertos**: Interfaces que definen cómo interactuar con el dominio
4. **Adaptadores**: Implementaciones concretas de los puertos

### Ventajas:
- ✅ **Testeable**: Puedes probar la lógica sin base de datos ni servidor
- ✅ **Flexible**: Cambiar de Express a Fastify, o de MongoDB a PostgreSQL es sencillo
- ✅ **Mantenible**: Código organizado y desacoplado
- ✅ **Escalable**: Fácil agregar nuevas funcionalidades

---

## 📁 ESTRUCTURA DEL PROYECTO

```
ArquLimpia_labo/
├── src/
│   ├── domain/                          # 🎯 NÚCLEO DEL NEGOCIO
│   │   ├── entities/                    # Modelos de datos
│   │   │   ├── Tarea.js                 # Entidad Tarea
│   │   │   └── Usuario.js               # Entidad Usuario
│   │   │
│   │   ├── repositories/                # Contratos (Interfaces)
│   │   │   ├── ITareaRepository.js      # Puerto para tareas
│   │   │   └── IUsuarioRepository.js    # Puerto para usuarios
│   │   │
│   │   └── use-cases/                   # Lógica de negocio pura
│   │       ├── tareas/
│   │       │   ├── CrearTarea.js        # Crear nueva tarea
│   │       │   ├── ListarTareas.js      # Listar todas las tareas
│   │       │   ├── CompletarTarea.js    # Marcar como completada
│   │       │   ├── EliminarTarea.js     # Eliminar tarea
│   │       │   ├── EditarTarea.js       # Editar título
│   │       │   └── FiltrarTareas.js     # Filtrar por estado/usuario
│   │       │
│   │       └── usuarios/
│   │           ├── RegistrarUsuario.js  # Registro con hash de password
│   │           ├── LoginUsuario.js      # Login con JWT
│   │           ├── ListarUsuarios.js    # Solo admin
│   │           └── EliminarUsuario.js   # Solo admin
│   │
│   ├── application/                     # 🔧 SERVICIOS DE APLICACIÓN
│   │   └── services/
│   │       ├── TareaService.js          # Orquesta casos de uso de tareas
│   │       └── UsuarioService.js        # Orquesta casos de uso de usuarios
│   │
│   ├── infrastructure/                  # 🔌 ADAPTADORES EXTERNOS
│   │   ├── persistence/                 # Implementaciones de repositorios
│   │   │   ├── memoria/
│   │   │   │   ├── RepoMemoriaTarea.js
│   │   │   │   └── RepoMemoriaUsuario.js
│   │   │   └── mongodb/                 # Para producción
│   │   │       ├── RepoMongoTarea.js
│   │   │       └── RepoMongoUsuario.js
│   │   │
│   │   ├── web/                         # Capa HTTP (Express)
│   │   │   ├── controllers/
│   │   │   │   ├── TareaController.js   # Maneja requests HTTP de tareas
│   │   │   │   └── UsuarioController.js # Maneja requests HTTP de usuarios
│   │   │   │
│   │   │   ├── routes/
│   │   │   │   ├── tareaRoutes.js       # Rutas de tareas
│   │   │   │   └── usuarioRoutes.js     # Rutas de usuarios
│   │   │   │
│   │   │   ├── middlewares/
│   │   │   │   ├── auth.middleware.js       # Verifica JWT
│   │   │   │   ├── admin.middleware.js      # Verifica rol admin
│   │   │   │   ├── validation.middleware.js # Valida datos
│   │   │   │   └── error.middleware.js      # Manejo global de errores
│   │   │   │
│   │   │   └── app.js                   # Configuración de Express
│   │   │
│   │   └── auth/
│   │       └── JwtService.js            # Generación y verificación de tokens
│   │
│   └── config/
│       ├── config.js                    # Configuración general
│       └── database.js                  # Conexión a MongoDB
│
├── .env                                 # Variables de entorno (NO subir a git)
├── .env.example                         # Ejemplo de variables
├── .gitignore
├── package.json
├── server.js                            # Punto de entrada
└── README.md
```

---

## 🎨 CAPAS Y RESPONSABILIDADES

### 1️⃣ **DOMAIN (Dominio)**
**Responsabilidad**: Contiene la lógica de negocio pura, sin dependencias externas.

#### **Entities (Entidades)**
- Modelos de datos con validaciones básicas
- No conocen la base de datos ni HTTP
- Ejemplo: `Tarea`, `Usuario`

#### **Repositories (Puertos)**
- Interfaces que definen qué operaciones se pueden hacer
- El dominio dice "QUÉ" hacer, no "CÓMO" hacerlo
- Ejemplo: `ITareaRepository` define `guardar()`, `listar()`, etc.

#### **Use Cases (Casos de Uso)**
- Lógica de negocio específica
- Un caso de uso = Una acción del usuario
- Ejemplos: `CrearTarea`, `LoginUsuario`

---

### 2️⃣ **APPLICATION (Aplicación)**
**Responsabilidad**: Orquesta múltiples casos de uso.

- Coordina la ejecución de varios casos de uso
- Maneja transacciones complejas
- Ejemplo: `TareaService` puede usar varios casos de uso juntos

---

### 3️⃣ **INFRASTRUCTURE (Infraestructura)**
**Responsabilidad**: Implementa los adaptadores externos.

#### **Persistence (Persistencia)**
- Implementaciones concretas de los repositorios
- Puede haber múltiples: Memoria, MongoDB, PostgreSQL
- El dominio no sabe cuál se está usando

#### **Web (HTTP)**
- Controllers: Reciben requests HTTP, llaman servicios, devuelven responses
- Routes: Definen endpoints y asocian con controllers
- Middlewares: Procesan requests antes de llegar a controllers

#### **Auth (Autenticación)**
- JWT: Generación y verificación de tokens
- Hashing de passwords con bcrypt

---

## 🔄 FLUJO DE DATOS

### Ejemplo: Crear una tarea

```
1. Cliente (Postman)
   POST /api/tareas
   Headers: { Authorization: "Bearer token" }
   Body: { titulo: "Estudiar" }
   ↓

2. Express (app.js)
   Recibe la petición HTTP
   ↓

3. Middleware de Autenticación
   Verifica el token JWT
   Extrae el usuario autenticado
   ↓

4. TareaController.crear()
   Extrae datos del request
   ↓

5. TareaService.crearTarea()
   Orquesta la operación
   ↓

6. CrearTarea.ejecutar()
   Lógica de negocio: Crea la entidad Tarea
   ↓

7. RepoMemoriaTarea.guardar() o RepoMongoTarea.guardar()
   Persiste los datos
   ↓

8. Respuesta HTTP
   { id, titulo, estado, usuarioId }
```

**VENTAJA**: Si mañana cambias de MongoDB a PostgreSQL, solo cambias el adaptador de persistencia. El resto del código no se toca.

---

## ✨ MEJORAS IMPLEMENTADAS

### 🔐 **1. SISTEMA DE AUTENTICACIÓN JWT**

#### ¿Qué es JWT?
JSON Web Token - Token firmado que contiene información del usuario.

#### ¿Por qué?
- **Stateless**: No necesitas guardar sesiones en el servidor
- **Seguro**: Token firmado, no se puede modificar
- **Escalable**: Perfecto para APIs REST

#### Implementación:
```javascript
// Al hacer login, se genera un token
const token = jwt.sign(
  { id: usuario.id, email: usuario.email, rol: usuario.rol },
  SECRET_KEY,
  { expiresIn: '24h' }
);

// En cada request protegido, se verifica
const decoded = jwt.verify(token, SECRET_KEY);
```

#### Flujo:
1. Usuario hace login → Recibe token
2. Usuario guarda token (localStorage, cookies)
3. Cada request incluye: `Authorization: Bearer <token>`
4. Middleware verifica token → Extrae datos del usuario
5. Controller recibe `req.usuario` con los datos

---

### 👥 **2. SISTEMA DE ROLES (Admin/Usuario)**

#### Roles:
- **admin**: Puede gestionar usuarios, ver todas las tareas
- **usuario**: Solo puede gestionar sus propias tareas

#### Implementación:
```javascript
// Middleware que verifica rol admin
function requireAdmin(req, res, next) {
  if (req.usuario.rol !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado' });
  }
  next();
}
```

#### Rutas protegidas:
```javascript
// Solo admin puede listar usuarios
router.get('/usuarios', auth, requireAdmin, controller.listar);

// Cualquier usuario autenticado puede crear tareas
router.post('/tareas', auth, controller.crear);
```

---

### ✅ **3. MÉTODOS ADICIONALES DE TAREAS**

#### Nuevos endpoints:
1. **Eliminar tarea**: `DELETE /api/tareas/:id`
2. **Editar título**: `PUT /api/tareas/:id`
3. **Filtrar por estado**: `GET /api/tareas?estado=pendiente`
4. **Filtrar por usuario**: `GET /api/tareas?usuarioId=123`
5. **Buscar por título**: `GET /api/tareas?search=estudiar`

#### ¿Por qué?
- CRUD completo (Create, Read, Update, Delete)
- Funcionalidad real que esperarías en una app de tareas

---

### 🛡️ **4. VALIDACIÓN DE DATOS**

#### Herramienta: `express-validator`

#### ¿Por qué?
- Evita que datos inválidos lleguen a la base de datos
- Mejora la seguridad (previene inyección)
- Mejores mensajes de error al cliente

#### Ejemplo:
```javascript
const validarCrearTarea = [
  body('titulo')
    .trim()
    .notEmpty().withMessage('El título es obligatorio')
    .isLength({ min: 3, max: 100 }).withMessage('Entre 3 y 100 caracteres'),
  validarResultados
];

router.post('/tareas', auth, validarCrearTarea, controller.crear);
```

---

### 🔧 **5. MANEJO CENTRALIZADO DE ERRORES**

#### Tipos de errores:
```javascript
class ErrorNegocio extends Error {
  constructor(mensaje, statusCode = 400) {
    super(mensaje);
    this.statusCode = statusCode;
  }
}
```

#### Middleware global:
```javascript
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});
```

#### ¿Por qué?
- Código más limpio
- Respuestas consistentes
- Fácil debugging

---

### 🌍 **6. VARIABLES DE ENTORNO**

#### Archivo `.env`:
```env
PORT=3001
NODE_ENV=development
JWT_SECRET=tu_clave_secreta_super_segura
JWT_EXPIRES_IN=24h

# MongoDB (para producción)
MONGODB_URI=mongodb://localhost:27017/tareas_db
# O en producción:
# MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/tareas_db
```

#### ¿Por qué?
- **Seguridad**: No expones secretos en el código
- **Flexibilidad**: Diferentes configs para dev/prod
- **Deployment**: Fácil cambiar configs sin tocar código

---

### 💾 **7. DOBLE IMPLEMENTACIÓN DE REPOSITORIOS**

#### Memoria (Desarrollo):
- Datos en RAM (array)
- Perfecto para testing y desarrollo
- No requiere instalación de DB

#### MongoDB (Producción):
- Persistencia real
- Escalable
- Fácil deployment (MongoDB Atlas es gratis)

#### Cambio dinámico:
```javascript
// En config.js
const USAR_MONGODB = process.env.NODE_ENV === 'production';

// En server.js
const repoTareas = USAR_MONGODB 
  ? new RepoMongoTarea()
  : new RepoMemoriaTarea();
```

---

## 📡 ENDPOINTS DE LA API

### **USUARIOS**

#### Registro
```http
POST /api/usuarios/registro
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@email.com",
  "password": "123456",
  "rol": "usuario"
}

Response 201:
{
  "id": "1",
  "nombre": "Juan Pérez",
  "email": "juan@email.com",
  "rol": "usuario"
}
```

#### Login
```http
POST /api/usuarios/login
Content-Type: application/json

{
  "email": "juan@email.com",
  "password": "123456"
}

Response 200:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usuario": {
    "id": "1",
    "nombre": "Juan Pérez",
    "email": "juan@email.com",
    "rol": "usuario"
  }
}
```

#### Listar usuarios (solo admin)
```http
GET /api/usuarios
Authorization: Bearer <token>

Response 200:
[
  {
    "id": "1",
    "nombre": "Juan Pérez",
    "email": "juan@email.com",
    "rol": "usuario"
  }
]
```

#### Eliminar usuario (solo admin)
```http
DELETE /api/usuarios/:id
Authorization: Bearer <token>

Response 200:
{
  "mensaje": "Usuario eliminado correctamente"
}
```

---

### **TAREAS**

#### Crear tarea
```http
POST /api/tareas
Authorization: Bearer <token>
Content-Type: application/json

{
  "titulo": "Estudiar arquitectura hexagonal"
}

Response 201:
{
  "id": "1",
  "titulo": "Estudiar arquitectura hexagonal",
  "estado": "pendiente",
  "usuarioId": "1",
  "fechaCreacion": "2025-11-29T10:00:00.000Z"
}
```

#### Listar tareas
```http
# Todas mis tareas
GET /api/tareas
Authorization: Bearer <token>

# Filtrar por estado
GET /api/tareas?estado=pendiente

# Buscar por título
GET /api/tareas?search=estudiar

Response 200:
[
  {
    "id": "1",
    "titulo": "Estudiar arquitectura hexagonal",
    "estado": "pendiente",
    "usuarioId": "1",
    "fechaCreacion": "2025-11-29T10:00:00.000Z"
  }
]
```

#### Completar tarea
```http
PATCH /api/tareas/:id/completar
Authorization: Bearer <token>

Response 200:
{
  "id": "1",
  "titulo": "Estudiar arquitectura hexagonal",
  "estado": "completada",
  "usuarioId": "1",
  "fechaCreacion": "2025-11-29T10:00:00.000Z"
}
```

#### Editar tarea
```http
PUT /api/tareas/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "titulo": "Estudiar arquitectura hexagonal y Clean Architecture"
}

Response 200:
{
  "id": "1",
  "titulo": "Estudiar arquitectura hexagonal y Clean Architecture",
  "estado": "pendiente",
  "usuarioId": "1"
}
```

#### Eliminar tarea
```http
DELETE /api/tareas/:id
Authorization: Bearer <token>

Response 200:
{
  "mensaje": "Tarea eliminada correctamente"
}
```

---

## 💾 BASE DE DATOS

### **OPCIÓN 1: Memoria (Desarrollo)**
- **Ventaja**: No requiere instalación, perfecto para testing
- **Desventaja**: Los datos se pierden al reiniciar
- **Uso**: Desarrollo local, demos

### **OPCIÓN 2: MongoDB (Producción)**

#### Setup local:
```bash
# Instalar MongoDB Community Edition
# Windows: https://www.mongodb.com/try/download/community

# O usar Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

#### Setup en la nube (MongoDB Atlas) - GRATIS:
1. Ir a https://www.mongodb.com/cloud/atlas
2. Crear cuenta gratis
3. Crear cluster (M0 Sandbox - FREE)
4. Crear usuario de base de datos
5. Whitelist IP (0.0.0.0/0 para permitir todas)
6. Obtener connection string:
   ```
   mongodb+srv://usuario:password@cluster0.xxxxx.mongodb.net/tareas_db
   ```
7. Copiar en `.env`:
   ```env
   MONGODB_URI=mongodb+srv://usuario:password@cluster0.xxxxx.mongodb.net/tareas_db
   ```

#### Modelos Mongoose:

**Tarea:**
```javascript
{
  titulo: String,
  estado: String (pendiente/completada),
  usuarioId: ObjectId (referencia a Usuario),
  fechaCreacion: Date
}
```

**Usuario:**
```javascript
{
  nombre: String,
  email: String (único),
  password: String (hasheado con bcrypt),
  rol: String (admin/usuario),
  fechaCreacion: Date
}
```

---

## 🚀 GUÍA DE DEPLOYMENT

### **Para exponer en el laboratorio:**

#### **Opción A: Usar tu laptop**
```bash
# 1. Clonar repositorio
git clone https://github.com/tu-usuario/arqulimpia-labo.git
cd arqulimpia-labo

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus configuraciones

# 4. Ejecutar
npm run dev
```

#### **Opción B: Computadora del laboratorio**
```bash
# Mismo proceso, pero asegúrate de:
1. Tener Node.js instalado (v18 o superior)
2. Tener conexión a internet (para MongoDB Atlas)
3. El puerto 3001 esté disponible
```

#### **Opción C: Deployment en la nube (Render/Railway)**

**Render (Gratis):**
1. Subir código a GitHub
2. Ir a https://render.com
3. New → Web Service
4. Conectar repositorio
5. Configurar:
   - Build: `npm install`
   - Start: `npm start`
   - Variables de entorno: Agregar las de `.env`
6. Deploy

**Railway (Gratis):**
1. Ir a https://railway.app
2. New Project → Deploy from GitHub
3. Seleccionar repositorio
4. Agregar variables de entorno
5. Deploy automático

---

## 📝 TESTING CON POSTMAN

### **Colección de Postman:**

1. **Crear usuario admin**
```
POST http://localhost:3001/api/usuarios/registro
{
  "nombre": "Admin",
  "email": "admin@test.com",
  "password": "admin123",
  "rol": "admin"
}
```

2. **Login**
```
POST http://localhost:3001/api/usuarios/login
{
  "email": "admin@test.com",
  "password": "admin123"
}
→ Copiar el token de la respuesta
```

3. **Crear tarea (con token)**
```
POST http://localhost:3001/api/tareas
Headers: Authorization: Bearer <token>
Body:
{
  "titulo": "Mi primera tarea"
}
```

4. **Listar tareas**
```
GET http://localhost:3001/api/tareas
Headers: Authorization: Bearer <token>
```

---

## 🎓 CONCEPTOS CLAVE PARA LA EXPOSICIÓN

### **1. ¿Por qué Arquitectura Hexagonal?**
- Separación de responsabilidades
- Código testeable y mantenible
- Independencia de frameworks y bases de datos

### **2. ¿Qué son los Ports & Adapters?**
- **Ports**: Interfaces que definen contratos
- **Adapters**: Implementaciones concretas (MongoDB, Express, etc.)

### **3. ¿Ventajas vs Arquitectura en capas tradicional?**
- Más flexible para cambiar tecnologías
- Mejor para testing (mockear adaptadores)
- Escalabilidad horizontal

### **4. ¿Cómo se comunican las capas?**
- Domain → No depende de nadie
- Application → Usa Domain
- Infrastructure → Implementa contratos de Domain

---

## 📚 RECURSOS ADICIONALES

- [Libro: "Implementing Domain-Driven Design" - Vaughn Vernon](https://www.amazon.com/Implementing-Domain-Driven-Design-Vaughn-Vernon/dp/0321834577)
- [Clean Architecture - Uncle Bob](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/)

---

## ✅ CHECKLIST DE IMPLEMENTACIÓN

- [ ] Corregir errores actuales
- [ ] Crear estructura de carpetas
- [ ] Implementar entidades (Domain)
- [ ] Implementar repositorios (Interfaces)
- [ ] Implementar casos de uso
- [ ] Implementar adaptadores de persistencia (Memoria)
- [ ] Implementar controladores y rutas
- [ ] Implementar autenticación JWT
- [ ] Implementar middlewares
- [ ] Implementar validaciones
- [ ] Testing con Postman
- [ ] Implementar adaptadores MongoDB
- [ ] Documentación README
- [ ] Deploy

---

**¡Listo para la implementación! 🚀**
