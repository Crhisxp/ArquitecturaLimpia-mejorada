/**
 * SERVICIO: JWT (JSON Web Token)
 * 
 * Servicio para generar y verificar tokens JWT.
 * 
 * ¿QUÉ ES JWT?
 * Un token firmado que contiene información del usuario.
 * Se envía en cada request para autenticar al usuario.
 * 
 * ESTRUCTURA DE UN JWT:
 * header.payload.signature
 * 
 * PAYLOAD incluye:
 * - id del usuario
 * - email
 * - rol
 * - exp (tiempo de expiración)
 * 
 * VENTAJAS:
 * - Stateless: No necesitas guardar sesiones en el servidor
 * - Escalable: Perfecto para APIs
 * - Seguro: Firmado digitalmente, no se puede alterar
 */

const jwt = require('jsonwebtoken');

class JwtService {
    constructor() {
        // La clave secreta se obtiene de las variables de entorno
        this.secretKey = process.env.JWT_SECRET || 'clave_secreta_default_cambiar_en_produccion';
        this.expiresIn = process.env.JWT_EXPIRES_IN || '24h';
    }
    
    /**
     * Genera un token JWT
     * @param {Object} payload - Datos a incluir en el token
     * @param {string|number} payload.id
     * @param {string} payload.email
     * @param {string} payload.rol
     * @returns {string} El token JWT
     */
    generarToken(payload) {
        try {
            const token = jwt.sign(
                payload,
                this.secretKey,
                { expiresIn: this.expiresIn }
            );
            return token;
        } catch (error) {
            throw new Error('Error al generar el token');
        }
    }
    
    /**
     * Verifica y decodifica un token JWT
     * @param {string} token 
     * @returns {Object} El payload decodificado
     * @throws {Error} Si el token es inválido o expiró
     */
    verificarToken(token) {
        try {
            const decoded = jwt.verify(token, this.secretKey);
            return decoded;
        } catch (error) {
            if (error.name === 'TokenExpiredError') {
                throw new Error('Token expirado');
            }
            if (error.name === 'JsonWebTokenError') {
                throw new Error('Token inválido');
            }
            throw new Error('Error al verificar el token');
        }
    }
    
    /**
     * Decodifica un token sin verificar (NO USAR para autenticación)
     * Útil solo para debugging
     * @param {string} token 
     * @returns {Object|null}
     */
    decodificar(token) {
        try {
            return jwt.decode(token);
        } catch (error) {
            return null;
        }
    }
}

module.exports = JwtService;
