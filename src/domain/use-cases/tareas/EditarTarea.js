/**
 * CASO DE USO: Editar Tarea
 * 
 * Permite editar el título de una tarea.
 * NUEVA FUNCIONALIDAD no presente en la versión anterior.
 */

class EditarTarea {
    /**
     * @param {ITareaRepository} tareaRepository 
     */
    constructor(tareaRepository) {
        this.tareaRepository = tareaRepository;
    }
    
    /**
     * Ejecuta el caso de uso
     * @param {string|number} id - ID de la tarea
     * @param {string} nuevoTitulo - Nuevo título
     * @param {string|number} usuarioId - ID del usuario (para verificar propiedad)
     * @param {boolean} esAdmin - Si el usuario es admin
     * @returns {Promise<Tarea>} La tarea actualizada
     */
    async ejecutar(id, nuevoTitulo, usuarioId, esAdmin = false) {
        // Validaciones
        if (!id) {
            throw new Error('El ID de la tarea es obligatorio');
        }
        
        if (!nuevoTitulo) {
            throw new Error('El nuevo título es obligatorio');
        }
        
        // Buscar la tarea
        const tarea = await this.tareaRepository.buscarPorId(id);
        
        if (!tarea) {
            throw new Error('Tarea no encontrada');
        }
        
        // Verificar propiedad
        if (!esAdmin && !tarea.perteneceA(usuarioId)) {
            throw new Error('No tienes permiso para editar esta tarea');
        }
        
        // Editar usando el método de la entidad
        tarea.editarTitulo(nuevoTitulo);
        
        // Actualizar en el repositorio
        const tareaActualizada = await this.tareaRepository.actualizar(tarea);
        
        return tareaActualizada;
    }
}

module.exports = EditarTarea;
