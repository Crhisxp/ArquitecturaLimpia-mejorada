/**
 * MIDDLEWARE: Verificación de rol Admin
 * 
 * Verifica que el usuario autenticado sea administrador.
 * 
 * IMPORTANTE: Este middleware debe usarse DESPUÉS de authMiddleware
 * porque necesita req.usuario
 * 
 * USO:
 * router.get('/usuarios', authMiddleware, adminMiddleware, controller.listar);
 * 
 * FLUJO:
 * 1. Verifica que req.usuario existe (viene de authMiddleware)
 * 2. Verifica que req.usuario.rol === 'admin'
 * 3. Si no es admin, retorna 403 Forbidden
 */

function adminMiddleware(req, res, next) {
    try {
        // Verificar que existe req.usuario (debería venir de authMiddleware)
        if (!req.usuario) {
            return res.status(401).json({
                error: 'Usuario no autenticado'
            });
        }
        
        // Verificar que el usuario sea admin
        if (req.usuario.rol !== 'admin') {
            return res.status(403).json({
                error: 'Acceso denegado. Se requiere rol de administrador'
            });
        }
        
        // Continuar al siguiente middleware o controller
        next();
        
    } catch (error) {
        return res.status(500).json({
            error: 'Error en la verificación de permisos'
        });
    }
}

module.exports = adminMiddleware;
