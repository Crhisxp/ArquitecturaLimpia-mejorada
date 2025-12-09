/**
 * CASO DE USO: Crear Tarea
 * 
 * Lógica de negocio para crear una nueva tarea.
 * 
 * MEJORAS respecto a la versión anterior:
 * 1. Recibe usuarioId (para asociar tarea al usuario autenticado)
 * 2. Usa la entidad Tarea mejorada con validaciones
 * 3. Retorna la tarea creada
 * 
 * PATRÓN: Inyección de dependencias
 * - Recibe el repositorio en el constructor
 * - No le importa SI es memoria o MongoDB
 */

const Tarea = require('../../entities/Tarea');

class CrearTarea {
    /**
     * @param {ITareaRepository} tareaRepository 
     */
    constructor(tareaRepository) {
        this.tareaRepository = tareaRepository;
    }
    
    /**
     * Ejecuta el caso de uso
     * @param {string} titulo - Título de la tarea
     * @param {string|number} usuarioId - ID del usuario que crea la tarea
     * @returns {Promise<Tarea>} La tarea creada
     */
    async ejecutar(titulo, usuarioId) {
        // Validación de entrada
        if (!titulo) {
            throw new Error('El título es obligatorio');
        }
        
        if (!usuarioId) {
            throw new Error('El ID de usuario es obligatorio');
        }
        
        // Generar ID único (timestamp + random para evitar colisiones)
        const id = Date.now() + Math.random().toString(36).substr(2, 9);
        
        // Crear la entidad (con sus validaciones internas)
        const tarea = new Tarea(id, titulo, usuarioId);
        
        // Persistir usando el repositorio
        const tareaGuardada = await this.tareaRepository.guardar(tarea);
        
        return tareaGuardada;
    }
}

module.exports = CrearTarea;
