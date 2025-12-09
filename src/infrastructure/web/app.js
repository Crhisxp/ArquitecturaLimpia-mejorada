const express = require('express');
const cors = require('cors');
const { errorMiddleware } = require('./middlewares/error.middleware');

function crearApp(rutasTareas, rutasUsuarios) {
  const app = express();
  
  // Middlewares globales
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  
  // Logging simple
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
  });
  
  // Health check
  app.get('/health', (req, res) => {
    res.json({ 
      status: 'ok', 
      timestamp: new Date(),
      message: 'API de Tareas - Arquitectura Hexagonal'
    });
  });

  // Ruta raíz
  app.get('/', (req, res) => {
    res.json({
      mensaje: 'Bienvenido a la API de Tareas',
      version: '1.0.0',
      endpoints: {
        usuarios: {
          registro: 'POST /api/usuarios/registro',
          login: 'POST /api/usuarios/login',
          listar: 'GET /api/usuarios (admin)',
          eliminar: 'DELETE /api/usuarios/:id (admin)'
        },
        tareas: {
          crear: 'POST /api/tareas',
          listar: 'GET /api/tareas',
          filtrar: 'GET /api/tareas?estado=pendiente&busqueda=texto',
          completar: 'PATCH /api/tareas/:id/completar',
          editar: 'PUT /api/tareas/:id',
          eliminar: 'DELETE /api/tareas/:id'
        }
      }
    });
  });
  
  // Rutas de la API
  app.use('/api/tareas', rutasTareas);
  app.use('/api/usuarios', rutasUsuarios);
  
  // Ruta 404
  app.use((req, res) => {
    res.status(404).json({ 
      error: 'Ruta no encontrada',
      path: req.path
    });
  });
  
  // Middleware de errores (DEBE IR AL FINAL)
  app.use(errorMiddleware);
  
  return app;
}

module.exports = crearApp;
