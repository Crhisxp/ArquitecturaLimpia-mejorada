/**
 * CASO DE USO: Filtrar Tareas
 * 
 * Filtra tareas por diferentes criterios.
 * NUEVA FUNCIONALIDAD para mejorar la búsqueda.
 * 
 * CRITERIOS:
 * - Por estado (pendiente/completada)
 * - Por búsqueda de título
 * - Por usuario (si no es admin)
 */

class FiltrarTareas {
    /**
     * @param {ITareaRepository} tareaRepository 
     */
    constructor(tareaRepository) {
        this.tareaRepository = tareaRepository;
    }
    
    /**
     * Ejecuta el caso de uso
     * @param {Object} filtros - Objeto con los filtros
     * @param {string} filtros.estado - 'pendiente' o 'completada'
     * @param {string} filtros.busqueda - Texto a buscar en el título
     * @param {string|number} usuarioId - ID del usuario (null para admin)
     * @returns {Promise<Tarea[]>} Array de tareas filtradas
     */
    async ejecutar(filtros = {}, usuarioId = null) {
        const { estado, busqueda } = filtros;
        
        let tareas = [];
        
        // Filtrar por estado
        if (estado) {
            tareas = await this.tareaRepository.filtrarPorEstado(estado, usuarioId);
        }
        // Filtrar por búsqueda de título
        else if (busqueda) {
            tareas = await this.tareaRepository.buscarPorTitulo(busqueda, usuarioId);
        }
        // Listar todas (del usuario o todas si es admin)
        else {
            if (usuarioId) {
                tareas = await this.tareaRepository.listarPorUsuario(usuarioId);
            } else {
                tareas = await this.tareaRepository.listar();
            }
        }
        
        return tareas;
    }
}

module.exports = FiltrarTareas;
