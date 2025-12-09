require('dotenv').config();
const config = require('./src/config/config');
const { conectarBD } = require('./src/config/database');

// ============================================================================
// IMPORTAR REPOSITORIOS
// ============================================================================
const RepoMemoriaTarea = require('./src/infrastructure/persistence/memoria/RepoMemoriaTarea');
const RepoMemoriaUsuario = require('./src/infrastructure/persistence/memoria/RepoMemoriaUsuario');
const RepoMongoTarea = require('./src/infrastructure/persistence/mongodb/RepoMongoTarea');
const RepoMongoUsuario = require('./src/infrastructure/persistence/mongodb/RepoMongoUsuario');

// ============================================================================
// IMPORTAR SERVICIOS
// ============================================================================
const PasswordHasher = require('./src/infrastructure/auth/PasswordHasher');
const JwtService = require('./src/infrastructure/auth/JwtService');

// ============================================================================
// IMPORTAR CASOS DE USO - TAREAS
// ============================================================================
const CrearTarea = require('./src/domain/use-cases/tareas/CrearTarea');
const ListarTareas = require('./src/domain/use-cases/tareas/ListarTareas');
const CompletarTarea = require('./src/domain/use-cases/tareas/CompletarTarea');
const EditarTarea = require('./src/domain/use-cases/tareas/EditarTarea');
const EliminarTarea = require('./src/domain/use-cases/tareas/EliminarTarea');
const FiltrarTareas = require('./src/domain/use-cases/tareas/FiltrarTareas');

// ============================================================================
// IMPORTAR CASOS DE USO - USUARIOS
// ============================================================================
const RegistrarUsuario = require('./src/domain/use-cases/usuarios/RegistrarUsuario');
const LoginUsuario = require('./src/domain/use-cases/usuarios/LoginUsuario');
const ListarUsuarios = require('./src/domain/use-cases/usuarios/ListarUsuarios');
const EliminarUsuario = require('./src/domain/use-cases/usuarios/EliminarUsuario');

// ============================================================================
// IMPORTAR CONTROLADORES
// ============================================================================
const TareaController = require('./src/infrastructure/web/controllers/TareaController');
const UsuarioController = require('./src/infrastructure/web/controllers/UsuarioController');

// ============================================================================
// IMPORTAR RUTAS
// ============================================================================
const crearRutasTareas = require('./src/infrastructure/web/routes/tareaRoutes');
const crearRutasUsuarios = require('./src/infrastructure/web/routes/usuarioRoutes');

// ============================================================================
// IMPORTAR APP
// ============================================================================
const crearApp = require('./src/infrastructure/web/app');

// ============================================================================
// INYECCIÓN DE DEPENDENCIAS (Dependency Injection)
// ============================================================================

async function iniciarServidor() {
  console.log('🔧 Iniciando inyección de dependencias...');

  // Conectar a la base de datos (si se usa MongoDB)
  await conectarBD();

  // 1. Crear repositorios según configuración
  const tareaRepo = config.USAR_MONGODB 
    ? new RepoMongoTarea() 
    : new RepoMemoriaTarea();
  
  const usuarioRepo = config.USAR_MONGODB 
    ? new RepoMongoUsuario() 
    : new RepoMemoriaUsuario();
  
  console.log(`✅ Repositorios creados (${config.USAR_MONGODB ? 'MongoDB' : 'Memoria'})`);

// 2. Crear servicios
const passwordHasher = new PasswordHasher();
const jwtService = new JwtService();
console.log('✅ Servicios de autenticación creados');

// 3. Crear casos de uso - Tareas
const crearTarea = new CrearTarea(tareaRepo);
const listarTareas = new ListarTareas(tareaRepo);
const completarTarea = new CompletarTarea(tareaRepo);
const editarTarea = new EditarTarea(tareaRepo);
const eliminarTarea = new EliminarTarea(tareaRepo);
const filtrarTareas = new FiltrarTareas(tareaRepo);
console.log('✅ Casos de uso de tareas creados');

// 4. Crear casos de uso - Usuarios
const registrarUsuario = new RegistrarUsuario(usuarioRepo, passwordHasher);
const loginUsuario = new LoginUsuario(usuarioRepo, passwordHasher, jwtService);
const listarUsuarios = new ListarUsuarios(usuarioRepo);
const eliminarUsuario = new EliminarUsuario(usuarioRepo, tareaRepo);
console.log('✅ Casos de uso de usuarios creados');

// 5. Crear controllers
const tareaController = new TareaController(
  crearTarea,
  listarTareas,
  completarTarea,
  editarTarea,
  eliminarTarea,
  filtrarTareas
);

const usuarioController = new UsuarioController(
  registrarUsuario,
  loginUsuario,
  listarUsuarios,
  eliminarUsuario
);
console.log('✅ Controladores creados');

// 6. Crear rutas
const rutasTareas = crearRutasTareas(tareaController);
const rutasUsuarios = crearRutasUsuarios(usuarioController);
console.log('✅ Rutas creadas');

// 7. Crear app
  const app = crearApp(rutasTareas, rutasUsuarios);
  console.log('✅ Aplicación Express creada');

  // ============================================================================
  // INICIAR SERVIDOR
  // ============================================================================

  const PORT = config.PORT;

  app.listen(PORT, () => {
    console.log('');
    console.log('='.repeat(60));
    console.log('🚀 SERVIDOR INICIADO CORRECTAMENTE');
    console.log('='.repeat(60));
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`📝 Modo: ${config.NODE_ENV}`);
    console.log(`💾 Base de datos: ${config.USAR_MONGODB ? 'MongoDB Atlas ☁️' : 'Memoria (desarrollo) 💻'}`);
    console.log(`🔐 JWT configurado con expiración: ${config.JWT_EXPIRES_IN}`);
    console.log('='.repeat(60));
    console.log('📚 Endpoints disponibles:');
    console.log('   GET  /health                              - Health check');
    console.log('   POST /api/usuarios/registro               - Registrar usuario');
    console.log('   POST /api/usuarios/login                  - Login');
    console.log('   GET  /api/usuarios (admin)                - Listar usuarios');
    console.log('   POST /api/tareas                          - Crear tarea');
    console.log('   GET  /api/tareas                          - Listar tareas');
    console.log('   GET  /api/tareas?estado=pendiente         - Filtrar por estado');
    console.log('   PATCH /api/tareas/:id/completar           - Completar tarea');
    console.log('   PUT  /api/tareas/:id                      - Editar tarea');
    console.log('   DELETE /api/tareas/:id                    - Eliminar tarea');
    console.log('='.repeat(60));
    console.log('');
  });
}

// Iniciar la aplicación
iniciarServidor().catch((error) => {
  console.error('❌ Error al iniciar el servidor:', error);
  process.exit(1);
});

// Manejo de errores no capturados
process.on('unhandledRejection', (error) => {
  console.error('❌ Error no manejado:', error);
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Excepción no capturada:', error);
  process.exit(1);
});
