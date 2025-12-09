/**
 * PUERTO (INTERFACE): ITareaRepository
 * 
 * Define el CONTRATO para operaciones con tareas.
 * El dominio usa esta interfaz, y la infraestructura la implementa.
 * 
 * PRINCIPIO: Inversión de Dependencias
 * - El dominio define QUÉ necesita
 * - La infraestructura implementa CÓMO se hace
 * 
 * VENTAJA: Puedes cambiar de base de datos sin tocar el dominio
 */

class ITareaRepository {
    /**
     * Guarda una tarea
     * @param {Tarea} tarea 
     * @returns {Tarea} La tarea guardada
     */
    async guardar(tarea) {
        throw new Error('Método guardar() debe ser implementado');
    }
    
    /**
     * Lista todas las tareas
     * @returns {Tarea[]} Array de tareas
     */
    async listar() {
        throw new Error('Método listar() debe ser implementado');
    }
    
    /**
     * Busca una tarea por ID
     * @param {string|number} id 
     * @returns {Tarea|null} La tarea o null si no existe
     */
    async buscarPorId(id) {
        throw new Error('Método buscarPorId() debe ser implementado');
    }
    
    /**
     * Lista tareas de un usuario específico
     * @param {string|number} usuarioId 
     * @returns {Tarea[]} Array de tareas del usuario
     */
    async listarPorUsuario(usuarioId) {
        throw new Error('Método listarPorUsuario() debe ser implementado');
    }
    
    /**
     * Filtra tareas por estado
     * @param {string} estado - 'pendiente' o 'completada'
     * @param {string|number} usuarioId - Opcional: filtrar por usuario
     * @returns {Tarea[]} Array de tareas filtradas
     */
    async filtrarPorEstado(estado, usuarioId = null) {
        throw new Error('Método filtrarPorEstado() debe ser implementado');
    }
    
    /**
     * Busca tareas por título (búsqueda parcial)
     * @param {string} busqueda - Texto a buscar
     * @param {string|number} usuarioId - Opcional: filtrar por usuario
     * @returns {Tarea[]} Array de tareas que coinciden
     */
    async buscarPorTitulo(busqueda, usuarioId = null) {
        throw new Error('Método buscarPorTitulo() debe ser implementado');
    }
    
    /**
     * Actualiza una tarea existente
     * @param {Tarea} tarea 
     * @returns {Tarea} La tarea actualizada
     */
    async actualizar(tarea) {
        throw new Error('Método actualizar() debe ser implementado');
    }
    
    /**
     * Elimina una tarea por ID
     * @param {string|number} id 
     * @returns {boolean} true si se eliminó, false si no existía
     */
    async eliminar(id) {
        throw new Error('Método eliminar() debe ser implementado');
    }
}

module.exports = ITareaRepository;
