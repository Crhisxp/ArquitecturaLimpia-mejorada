/**
 * CASO DE USO: Eliminar Tarea
 * 
 * Elimina una tarea del sistema.
 * NUEVA FUNCIONALIDAD - CRUD completo.
 */

class EliminarTarea {
    /**
     * @param {ITareaRepository} tareaRepository 
     */
    constructor(tareaRepository) {
        this.tareaRepository = tareaRepository;
    }
    
    /**
     * Ejecuta el caso de uso
     * @param {string|number} id - ID de la tarea
     * @param {string|number} usuarioId - ID del usuario (para verificar propiedad)
     * @param {boolean} esAdmin - Si el usuario es admin
     * @returns {Promise<boolean>} true si se eliminó
     */
    async ejecutar(id, usuarioId, esAdmin = false) {
        // Validación
        if (!id) {
            throw new Error('El ID de la tarea es obligatorio');
        }
        
        // Buscar la tarea
        const tarea = await this.tareaRepository.buscarPorId(id);
        
        if (!tarea) {
            throw new Error('Tarea no encontrada');
        }
        
        // Verificar propiedad
        if (!esAdmin && !tarea.perteneceA(usuarioId)) {
            throw new Error('No tienes permiso para eliminar esta tarea');
        }
        
        // Eliminar
        const eliminada = await this.tareaRepository.eliminar(id);
        
        return eliminada;
    }
}

module.exports = EliminarTarea;
