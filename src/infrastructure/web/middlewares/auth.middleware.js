/**
 * MIDDLEWARE: Autenticación
 * 
 * Verifica que el request incluya un token JWT válido.
 * 
 * FLUJO:
 * 1. Extrae el token del header Authorization
 * 2. Verifica el token con JwtService
 * 3. Agrega los datos del usuario a req.usuario
 * 4. Llama a next() para continuar al controller
 * 
 * SI EL TOKEN ES INVÁLIDO:
 * - Retorna 401 Unauthorized
 * - NO llega al controller
 * 
 * HEADERS REQUERIDOS:
 * Authorization: Bearer <token>
 */

const JwtService = require('../../auth/JwtService');

function authMiddleware(req, res, next) {
    try {
        // Extraer el token del header
        const authHeader = req.headers.authorization;
        
        if (!authHeader) {
            return res.status(401).json({
                error: 'Token no proporcionado. Header Authorization requerido'
            });
        }
        
        // El formato debe ser: "Bearer <token>"
        const partes = authHeader.split(' ');
        
        if (partes.length !== 2 || partes[0] !== 'Bearer') {
            return res.status(401).json({
                error: 'Formato de token inválido. Use: Authorization: Bearer <token>'
            });
        }
        
        const token = partes[1];
        
        // Verificar el token
        const jwtService = new JwtService();
        const payload = jwtService.verificarToken(token);
        
        // Agregar datos del usuario al request
        req.usuario = {
            id: payload.id,
            email: payload.email,
            rol: payload.rol
        };
        
        // Continuar al siguiente middleware o controller
        next();
        
    } catch (error) {
        return res.status(401).json({
            error: error.message || 'Token inválido'
        });
    }
}

module.exports = authMiddleware;
