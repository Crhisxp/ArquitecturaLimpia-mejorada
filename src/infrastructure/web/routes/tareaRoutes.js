const express = require('express');
const { body, query } = require('express-validator');
const authMiddleware = require('../middlewares/auth.middleware');
const validarResultados = require('../middlewares/validation.middleware');

// Validaciones
const validarCrearTarea = [
  body('titulo')
    .trim()
    .notEmpty().withMessage('El título es requerido')
    .isLength({ min: 3, max: 100 }).withMessage('El título debe tener entre 3 y 100 caracteres'),
  validarResultados
];

const validarEditarTarea = [
  body('titulo')
    .trim()
    .notEmpty().withMessage('El título es requerido')
    .isLength({ min: 3, max: 100 }).withMessage('El título debe tener entre 3 y 100 caracteres'),
  validarResultados
];

const validarFiltros = [
  query('estado')
    .optional()
    .isIn(['pendiente', 'completada']).withMessage('Estado inválido. Debe ser "pendiente" o "completada"'),
  query('busqueda')
    .optional()
    .trim()
    .isLength({ min: 1 }).withMessage('La búsqueda debe tener al menos 1 caracter'),
  validarResultados
];

function crearRutasTareas(tareaController) {
  const router = express.Router();

  // Todas las rutas requieren autenticación
  
  // POST /api/tareas - Crear nueva tarea
  router.post(
    '/',
    authMiddleware,
    validarCrearTarea,
    (req, res, next) => tareaController.crear(req, res, next)
  );

  // GET /api/tareas - Listar/Filtrar tareas
  router.get(
    '/',
    authMiddleware,
    validarFiltros,
    (req, res, next) => {
      // Si hay filtros, usa filtrar, sino usa listar
      if (req.query.estado || req.query.busqueda) {
        tareaController.filtrar(req, res, next);
      } else {
        tareaController.listar(req, res, next);
      }
    }
  );

  // PATCH /api/tareas/:id/completar - Completar tarea
  router.patch(
    '/:id/completar',
    authMiddleware,
    (req, res, next) => tareaController.completar(req, res, next)
  );

  // PUT /api/tareas/:id - Editar tarea
  router.put(
    '/:id',
    authMiddleware,
    validarEditarTarea,
    (req, res, next) => tareaController.editar(req, res, next)
  );

  // DELETE /api/tareas/:id - Eliminar tarea
  router.delete(
    '/:id',
    authMiddleware,
    (req, res, next) => tareaController.eliminar(req, res, next)
  );

  return router;
}

module.exports = crearRutasTareas;
