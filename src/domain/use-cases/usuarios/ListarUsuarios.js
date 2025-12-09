/**
 * CASO DE USO: Listar Usuarios
 * 
 * Lista todos los usuarios del sistema.
 * SOLO ADMIN puede ejecutar este caso de uso.
 */

class ListarUsuarios {
    /**
     * @param {IUsuarioRepository} usuarioRepository 
     */
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }
    
    /**
     * Ejecuta el caso de uso
     * @returns {Promise<Usuario[]>} Array de usuarios (sin passwords)
     */
    async ejecutar() {
        const usuarios = await this.usuarioRepository.listar();
        return usuarios;
    }
}

module.exports = ListarUsuarios;
