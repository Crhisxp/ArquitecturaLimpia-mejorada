/**
 * CASO DE USO: Eliminar Usuario
 * 
 * Elimina un usuario del sistema.
 * SOLO ADMIN puede ejecutar este caso de uso.
 * 
 * MEJORA: También elimina todas las tareas del usuario.
 */

class EliminarUsuario {
    /**
     * @param {IUsuarioRepository} usuarioRepository 
     * @param {ITareaRepository} tareaRepository - Para eliminar tareas del usuario
     */
    constructor(usuarioRepository, tareaRepository) {
        this.usuarioRepository = usuarioRepository;
        this.tareaRepository = tareaRepository;
    }
    
    /**
     * Ejecuta el caso de uso
     * @param {string|number} id - ID del usuario a eliminar
     * @returns {Promise<boolean>} true si se eliminó
     */
    async ejecutar(id) {
        // Validación
        if (!id) {
            throw new Error('El ID del usuario es obligatorio');
        }
        
        // Verificar que el usuario existe
        const usuario = await this.usuarioRepository.buscarPorId(id);
        
        if (!usuario) {
            throw new Error('Usuario no encontrado');
        }
        
        // Eliminar todas las tareas del usuario
        const tareas = await this.tareaRepository.listarPorUsuario(id);
        for (const tarea of tareas) {
            await this.tareaRepository.eliminar(tarea.id);
        }
        
        // Eliminar el usuario
        const eliminado = await this.usuarioRepository.eliminar(id);
        
        return eliminado;
    }
}

module.exports = EliminarUsuario;
