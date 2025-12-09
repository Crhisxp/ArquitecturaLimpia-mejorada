/**
 * MIDDLEWARE: Manejo global de errores
 * 
 * Middleware de Express para manejar todos los errores de forma centralizada.
 * 
 * VENTAJAS:
 * - Respuestas consistentes
 * - Logging centralizado
 * - No exponer detalles técnicos en producción
 * 
 * IMPORTANTE: Este middleware debe ir AL FINAL de todas las rutas
 * 
 * USO en app.js:
 * app.use('/api', routes);
 * app.use(errorMiddleware); // AL FINAL
 */

function errorMiddleware(err, req, res, next) {
    // Log del error (en producción iría a un servicio de logging)
    console.error('Error capturado:', {
        mensaje: err.message,
        stack: err.stack,
        ruta: req.path,
        metodo: req.method,
        ip: req.ip,
        timestamp: new Date().toISOString()
    });
    
    // Determinar el código de estado
    const statusCode = err.statusCode || 500;
    
    // Mensaje de error
    const mensaje = err.message || 'Error interno del servidor';
    
    // Respuesta
    const respuesta = {
        error: mensaje,
        timestamp: new Date().toISOString(),
        path: req.path
    };
    
    // En desarrollo, incluir el stack trace
    if (process.env.NODE_ENV === 'development') {
        respuesta.stack = err.stack;
    }
    
    // Enviar respuesta
    res.status(statusCode).json(respuesta);
}

/**
 * Clase de error personalizado para errores de negocio
 */
class ErrorNegocio extends Error {
    constructor(mensaje, statusCode = 400) {
        super(mensaje);
        this.name = 'ErrorNegocio';
        this.statusCode = statusCode;
    }
}

module.exports = { errorMiddleware, ErrorNegocio };
