/**
 * ADAPTER: Repositorio de Usuarios en Memoria
 * 
 * Implementación concreta del IUsuarioRepository usando un array en memoria.
 */

const IUsuarioRepository = require('../../../domain/repositories/IUsuarioRepository');

class RepoMemoriaUsuario extends IUsuarioRepository {
    constructor() {
        super();
        this.usuarios = []; // Array en memoria
    }
    
    /**
     * Guarda un usuario
     */
    async guardar(usuario) {
        this.usuarios.push(usuario);
        // Retornar sin password
        return usuario.toJSON();
    }
    
    /**
     * Lista todos los usuarios (sin passwords)
     */
    async listar() {
        return this.usuarios.map(u => u.toJSON());
    }
    
    /**
     * Busca un usuario por ID
     */
    async buscarPorId(id) {
        const usuario = this.usuarios.find(u => u.id == id);
        return usuario || null;
    }
    
    /**
     * Busca un usuario por email
     * IMPORTANTE: Retorna el usuario CON password (para verificar en login)
     */
    async buscarPorEmail(email) {
        const emailLower = email.toLowerCase();
        const usuario = this.usuarios.find(u => u.email.toLowerCase() === emailLower);
        return usuario || null;
    }
    
    /**
     * Verifica si existe un email
     */
    async existeEmail(email) {
        const emailLower = email.toLowerCase();
        return this.usuarios.some(u => u.email.toLowerCase() === emailLower);
    }
    
    /**
     * Actualiza un usuario
     */
    async actualizar(usuario) {
        const index = this.usuarios.findIndex(u => u.id == usuario.id);
        
        if (index === -1) {
            throw new Error('Usuario no encontrado para actualizar');
        }
        
        this.usuarios[index] = usuario;
        return usuario.toJSON();
    }
    
    /**
     * Elimina un usuario por ID
     */
    async eliminar(id) {
        const index = this.usuarios.findIndex(u => u.id == id);
        
        if (index === -1) {
            return false;
        }
        
        this.usuarios.splice(index, 1);
        return true;
    }
    
    /**
     * Cuenta el total de usuarios
     */
    async contar() {
        return this.usuarios.length;
    }
}

module.exports = RepoMemoriaUsuario;
