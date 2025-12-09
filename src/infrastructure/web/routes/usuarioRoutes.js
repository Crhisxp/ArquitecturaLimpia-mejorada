const express = require('express');
const { body } = require('express-validator');
const authMiddleware = require('../middlewares/auth.middleware');
const adminMiddleware = require('../middlewares/admin.middleware');
const validarResultados = require('../middlewares/validation.middleware');

// Validaciones
const validarRegistro = [
  body('nombre')
    .trim()
    .notEmpty().withMessage('El nombre es requerido')
    .isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres'),
  body('email')
    .isEmail().withMessage('Email inválido')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  body('rol')
    .optional()
    .isIn(['admin', 'usuario']).withMessage('Rol inválido. Debe ser "admin" o "usuario"'),
  validarResultados
];

const validarLogin = [
  body('email')
    .isEmail().withMessage('Email inválido')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('La contraseña es requerida'),
  validarResultados
];

function crearRutasUsuarios(usuarioController) {
  const router = express.Router();

  // Rutas públicas (no requieren autenticación)
  
  // POST /api/usuarios/registro - Registrar nuevo usuario
  router.post(
    '/registro',
    validarRegistro,
    (req, res, next) => usuarioController.registrar(req, res, next)
  );

  // POST /api/usuarios/login - Login de usuario
  router.post(
    '/login',
    validarLogin,
    (req, res, next) => usuarioController.login(req, res, next)
  );

  // Rutas protegidas (requieren autenticación y rol admin)
  
  // GET /api/usuarios - Listar todos los usuarios (solo admin)
  router.get(
    '/',
    authMiddleware,
    adminMiddleware,
    (req, res, next) => usuarioController.listar(req, res, next)
  );

  // DELETE /api/usuarios/:id - Eliminar usuario (solo admin)
  router.delete(
    '/:id',
    authMiddleware,
    adminMiddleware,
    (req, res, next) => usuarioController.eliminar(req, res, next)
  );

  return router;
}

module.exports = crearRutasUsuarios;
