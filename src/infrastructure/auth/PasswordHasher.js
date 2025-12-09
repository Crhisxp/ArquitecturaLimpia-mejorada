/**
 * SERVICIO: Password Hasher
 * 
 * Servicio para hashear y comparar passwords usando bcrypt.
 * 
 * ¿POR QUÉ HASHEAR PASSWORDS?
 * - NUNCA guardar passwords en texto plano
 * - Si alguien accede a la BD, no puede ver los passwords
 * 
 * ¿QUÉ ES BCRYPT?
 * - Algoritmo de hashing diseñado para passwords
 * - Incluye "salt" automático (aleatorización)
 * - Lento intencionalmente (previene ataques de fuerza bruta)
 * 
 * EJEMPLO:
 * password: "123456"
 * hash: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"
 * 
 * Cada vez que hasheas "123456", obtienes un hash diferente,
 * pero compare() sigue funcionando.
 */

const bcrypt = require('bcryptjs');

class PasswordHasher {
    constructor() {
        // Número de rondas de salt (10 es estándar, más alto = más seguro pero más lento)
        this.saltRounds = 10;
    }
    
    /**
     * Hashea un password
     * @param {string} password - Password en texto plano
     * @returns {Promise<string>} Password hasheado
     */
    async hash(password) {
        try {
            const hash = await bcrypt.hash(password, this.saltRounds);
            return hash;
        } catch (error) {
            throw new Error('Error al hashear el password');
        }
    }
    
    /**
     * Compara un password en texto plano con un hash
     * @param {string} password - Password en texto plano
     * @param {string} hash - Password hasheado
     * @returns {Promise<boolean>} true si coinciden
     */
    async compare(password, hash) {
        try {
            const esValido = await bcrypt.compare(password, hash);
            return esValido;
        } catch (error) {
            throw new Error('Error al comparar passwords');
        }
    }
}

module.exports = PasswordHasher;
