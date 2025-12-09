/**
 * ADAPTER: Repositorio de Tareas en Memoria
 * 
 * Implementación concreta del ITareaRepository usando un array en memoria.
 * 
 * VENTAJAS:
 * - No requiere base de datos
 * - Perfecto para desarrollo y testing
 * - Muy rápido
 * 
 * DESVENTAJAS:
 * - Los datos se pierden al reiniciar
 * - No escalable para producción
 * 
 * PATRÓN: Esta clase implementa la interfaz ITareaRepository
 */

const ITareaRepository = require('../../../domain/repositories/ITareaRepository');

class RepoMemoriaTarea extends ITareaRepository {
    constructor() {
        super();
        this.tareas = []; // Array en memoria
    }
    
    /**
     * Guarda una tarea
     */
    async guardar(tarea) {
        this.tareas.push(tarea);
        return tarea;
    }
    
    /**
     * Lista todas las tareas
     */
    async listar() {
        return [...this.tareas]; // Copia para evitar mutaciones
    }
    
    /**
     * Busca una tarea por ID
     */
    async buscarPorId(id) {
        const tarea = this.tareas.find(t => t.id == id);
        return tarea || null;
    }
    
    /**
     * Lista tareas de un usuario específico
     */
    async listarPorUsuario(usuarioId) {
        return this.tareas.filter(t => t.usuarioId == usuarioId);
    }
    
    /**
     * Filtra tareas por estado
     */
    async filtrarPorEstado(estado, usuarioId = null) {
        let tareasFiltradas = this.tareas.filter(t => t.estado === estado);
        
        // Si se especifica usuario, filtrar también por usuario
        if (usuarioId) {
            tareasFiltradas = tareasFiltradas.filter(t => t.usuarioId == usuarioId);
        }
        
        return tareasFiltradas;
    }
    
    /**
     * Busca tareas por título (búsqueda parcial)
     */
    async buscarPorTitulo(busqueda, usuarioId = null) {
        const busquedaLower = busqueda.toLowerCase();
        let tareasEncontradas = this.tareas.filter(t => 
            t.titulo.toLowerCase().includes(busquedaLower)
        );
        
        // Si se especifica usuario, filtrar también por usuario
        if (usuarioId) {
            tareasEncontradas = tareasEncontradas.filter(t => t.usuarioId == usuarioId);
        }
        
        return tareasEncontradas;
    }
    
    /**
     * Actualiza una tarea existente
     */
    async actualizar(tarea) {
        const index = this.tareas.findIndex(t => t.id == tarea.id);
        
        if (index === -1) {
            throw new Error('Tarea no encontrada para actualizar');
        }
        
        this.tareas[index] = tarea;
        return tarea;
    }
    
    /**
     * Elimina una tarea por ID
     */
    async eliminar(id) {
        const index = this.tareas.findIndex(t => t.id == id);
        
        if (index === -1) {
            return false;
        }
        
        this.tareas.splice(index, 1);
        return true;
    }
}

module.exports = RepoMemoriaTarea;
