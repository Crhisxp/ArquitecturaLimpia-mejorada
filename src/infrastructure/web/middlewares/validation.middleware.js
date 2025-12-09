/**
 * MIDDLEWARE: Validación de datos
 * 
 * Procesa los resultados de express-validator.
 * 
 * CÓMO FUNCIONA:
 * 1. express-validator valida los datos
 * 2. Este middleware verifica si hubo errores
 * 3. Si hay errores, retorna 400 con los mensajes
 * 4. Si no hay errores, continúa al controller
 * 
 * USO:
 * const validarRegistro = [
 *   body('email').isEmail(),
 *   body('password').isLength({ min: 6 }),
 *   validarResultados
 * ];
 * 
 * router.post('/registro', validarRegistro, controller.registrar);
 */

const { validationResult } = require('express-validator');

function validarResultados(req, res, next) {
    // Obtener errores de validación
    const errores = validationResult(req);
    
    if (!errores.isEmpty()) {
        // Formatear errores para una respuesta más clara
        const erroresFormateados = errores.array().map(error => ({
            campo: error.path,
            mensaje: error.msg,
            valorRecibido: error.value
        }));
        
        return res.status(400).json({
            error: 'Datos de entrada inválidos',
            errores: erroresFormateados
        });
    }
    
    // Si no hay errores, continuar
    next();
}

module.exports = validarResultados;
