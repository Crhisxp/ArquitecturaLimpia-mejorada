/**
 * CASO DE USO: Listar Tareas
 * 
 * Lista las tareas de un usuario.
 * 
 * MEJORAS:
 * 1. Puede filtrar por usuario
 * 2. Soporte para admin (ve todas las tareas)
 */

class ListarTareas {
    /**
     * @param {ITareaRepository} tareaRepository 
     */
    constructor(tareaRepository) {
        this.tareaRepository = tareaRepository;
    }
    
    /**
     * Ejecuta el caso de uso
     * @param {string|number} usuarioId - ID del usuario (null para admin que ve todas)
     * @returns {Promise<Tarea[]>} Array de tareas
     */
    async ejecutar(usuarioId = null) {
        // Si no se especifica usuario, listar todas (para admin)
        if (!usuarioId) {
            return await this.tareaRepository.listar();
        }
        
        // Listar solo las del usuario
        return await this.tareaRepository.listarPorUsuario(usuarioId);
    }
}

module.exports = ListarTareas;
