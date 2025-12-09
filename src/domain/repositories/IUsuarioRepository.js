/**
 * PUERTO (INTERFACE): IUsuarioRepository
 * 
 * Define el CONTRATO para operaciones con usuarios.
 * 
 * MEJORA: Sistema de autenticación requiere operaciones específicas:
 * - Buscar por email (para login)
 * - Verificar si existe email (para registro)
 */

class IUsuarioRepository {
    /**
     * Guarda un usuario
     * @param {Usuario} usuario 
     * @returns {Usuario} El usuario guardado (sin password en el retorno)
     */
    async guardar(usuario) {
        throw new Error('Método guardar() debe ser implementado');
    }
    
    /**
     * Lista todos los usuarios (solo admin)
     * @returns {Usuario[]} Array de usuarios (sin passwords)
     */
    async listar() {
        throw new Error('Método listar() debe ser implementado');
    }
    
    /**
     * Busca un usuario por ID
     * @param {string|number} id 
     * @returns {Usuario|null} El usuario o null si no existe
     */
    async buscarPorId(id) {
        throw new Error('Método buscarPorId() debe ser implementado');
    }
    
    /**
     * Busca un usuario por email
     * CRÍTICO para login
     * @param {string} email 
     * @returns {Usuario|null} El usuario (con password) o null
     */
    async buscarPorEmail(email) {
        throw new Error('Método buscarPorEmail() debe ser implementado');
    }
    
    /**
     * Verifica si existe un email
     * CRÍTICO para evitar duplicados en registro
     * @param {string} email 
     * @returns {boolean} true si existe
     */
    async existeEmail(email) {
        throw new Error('Método existeEmail() debe ser implementado');
    }
    
    /**
     * Actualiza un usuario
     * @param {Usuario} usuario 
     * @returns {Usuario} El usuario actualizado
     */
    async actualizar(usuario) {
        throw new Error('Método actualizar() debe ser implementado');
    }
    
    /**
     * Elimina un usuario por ID
     * @param {string|number} id 
     * @returns {boolean} true si se eliminó, false si no existía
     */
    async eliminar(id) {
        throw new Error('Método eliminar() debe ser implementado');
    }
    
    /**
     * Cuenta el total de usuarios
     * @returns {number} Cantidad de usuarios
     */
    async contar() {
        throw new Error('Método contar() debe ser implementado');
    }
}

module.exports = IUsuarioRepository;
