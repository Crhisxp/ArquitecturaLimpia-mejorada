/**
 * ENTIDAD: Tarea
 * 
 * Representa una tarea en el sistema.
 * Esta es una entidad del DOMINIO, no conoce nada sobre base de datos ni HTTP.
 * 
 * MEJORAS respecto a la versión anterior:
 * 1. Validaciones en el constructor
 * 2. Método para completar (encapsula la lógica)
 * 3. Método para editar título (con validación)
 * 4. Fecha de creación automática
 * 5. Referencia al usuario propietario
 */

class Tarea {
    /**
     * @param {string|number} id - Identificador único
     * @param {string} titulo - Título de la tarea
     * @param {string|number} usuarioId - ID del usuario propietario
     * @param {string} estado - Estado: 'pendiente' o 'completada'
     * @param {Date} fechaCreacion - Fecha de creación
     */
    constructor(id, titulo, usuarioId, estado = 'pendiente', fechaCreacion = new Date()) {
        // Validaciones
        if (!id) {
            throw new Error('El ID de la tarea es obligatorio');
        }
        
        if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
            throw new Error('El título es obligatorio y debe ser un texto');
        }
        
        if (titulo.trim().length < 3) {
            throw new Error('El título debe tener al menos 3 caracteres');
        }
        
        if (titulo.trim().length > 100) {
            throw new Error('El título no puede exceder 100 caracteres');
        }
        
        if (!usuarioId) {
            throw new Error('El ID de usuario es obligatorio');
        }
        
        const estadosValidos = ['pendiente', 'completada'];
        if (!estadosValidos.includes(estado)) {
            throw new Error(`El estado debe ser: ${estadosValidos.join(' o ')}`);
        }
        
        // Asignación de propiedades
        this.id = id;
        this.titulo = titulo.trim();
        this.usuarioId = usuarioId;
        this.estado = estado;
        this.fechaCreacion = fechaCreacion;
    }
    
    /**
     * Marca la tarea como completada
     * VENTAJA: La lógica de cambiar estado está encapsulada en la entidad
     */
    completar() {
        if (this.estado === 'completada') {
            throw new Error('La tarea ya está completada');
        }
        this.estado = 'completada';
    }
    
    /**
     * Edita el título de la tarea
     * @param {string} nuevoTitulo 
     */
    editarTitulo(nuevoTitulo) {
        if (!nuevoTitulo || typeof nuevoTitulo !== 'string' || nuevoTitulo.trim() === '') {
            throw new Error('El nuevo título es obligatorio');
        }
        
        if (nuevoTitulo.trim().length < 3) {
            throw new Error('El título debe tener al menos 3 caracteres');
        }
        
        if (nuevoTitulo.trim().length > 100) {
            throw new Error('El título no puede exceder 100 caracteres');
        }
        
        this.titulo = nuevoTitulo.trim();
    }
    
    /**
     * Verifica si la tarea pertenece a un usuario
     * @param {string|number} usuarioId 
     * @returns {boolean}
     */
    perteneceA(usuarioId) {
        return this.usuarioId == usuarioId;
    }
    
    /**
     * Convierte la tarea a un objeto plano (para JSON)
     * @returns {Object}
     */
    toJSON() {
        return {
            id: this.id,
            titulo: this.titulo,
            estado: this.estado,
            usuarioId: this.usuarioId,
            fechaCreacion: this.fechaCreacion
        };
    }
}

module.exports = Tarea;
