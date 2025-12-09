/**
 * CASO DE USO: Completar Tarea
 * 
 * Marca una tarea como completada.
 * 
 * MEJORAS:
 * 1. Verifica que la tarea existe
 * 2. Verifica que la tarea pertenece al usuario (seguridad)
 * 3. Usa el método completar() de la entidad
 */

class CompletarTarea {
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
     * @param {boolean} esAdmin - Si el usuario es admin (puede completar cualquier tarea)
     * @returns {Promise<Tarea>} La tarea completada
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
        
        // Verificar propiedad (solo si no es admin)
        if (!esAdmin && !tarea.perteneceA(usuarioId)) {
            throw new Error('No tienes permiso para completar esta tarea');
        }
        
        // Completar usando el método de la entidad
        tarea.completar();
        
        // Actualizar en el repositorio
        const tareaActualizada = await this.tareaRepository.actualizar(tarea);
        
        return tareaActualizada;
    }
}

module.exports = CompletarTarea;
