/**
 * ENTIDAD: Usuario
 * 
 * Representa un usuario en el sistema.
 * NUEVA ENTIDAD para el sistema de autenticación.
 * 
 * CARACTERÍSTICAS:
 * 1. Validación de email
 * 2. Roles (admin/usuario)
 * 3. Password hasheado (usando bcrypt en capa de infraestructura)
 * 4. Métodos de validación
 */

class Usuario {
    /**
     * @param {string|number} id - Identificador único
     * @param {string} nombre - Nombre completo
     * @param {string} email - Email único
     * @param {string} password - Password hasheado
     * @param {string} rol - Rol: 'admin' o 'usuario'
     * @param {Date} fechaCreacion - Fecha de creación
     */
    constructor(id, nombre, email, password, rol = 'usuario', fechaCreacion = new Date()) {
        // Validaciones
        if (!id) {
            throw new Error('El ID del usuario es obligatorio');
        }
        
        if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
            throw new Error('El nombre es obligatorio');
        }
        
        if (nombre.trim().length < 2) {
            throw new Error('El nombre debe tener al menos 2 caracteres');
        }
        
        if (!email || !this._validarEmail(email)) {
            throw new Error('El email no es válido');
        }
        
        if (!password || password.length < 6) {
            throw new Error('El password debe tener al menos 6 caracteres');
        }
        
        const rolesValidos = ['admin', 'usuario'];
        if (!rolesValidos.includes(rol)) {
            throw new Error(`El rol debe ser: ${rolesValidos.join(' o ')}`);
        }
        
        // Asignación de propiedades
        this.id = id;
        this.nombre = nombre.trim();
        this.email = email.toLowerCase().trim();
        this.password = password; // Ya debe venir hasheado
        this.rol = rol;
        this.fechaCreacion = fechaCreacion;
    }
    
    /**
     * Valida formato de email
     * @param {string} email 
     * @returns {boolean}
     * @private
     */
    _validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    /**
     * Verifica si el usuario es administrador
     * @returns {boolean}
     */
    esAdmin() {
        return this.rol === 'admin';
    }
    
    /**
     * Actualiza el nombre del usuario
     * @param {string} nuevoNombre 
     */
    actualizarNombre(nuevoNombre) {
        if (!nuevoNombre || typeof nuevoNombre !== 'string' || nuevoNombre.trim() === '') {
            throw new Error('El nuevo nombre es obligatorio');
        }
        
        if (nuevoNombre.trim().length < 2) {
            throw new Error('El nombre debe tener al menos 2 caracteres');
        }
        
        this.nombre = nuevoNombre.trim();
    }
    
    /**
     * Convierte el usuario a JSON (sin password)
     * IMPORTANTE: No exponemos el password en las respuestas
     * @returns {Object}
     */
    toJSON() {
        return {
            id: this.id,
            nombre: this.nombre,
            email: this.email,
            rol: this.rol,
            fechaCreacion: this.fechaCreacion
        };
    }
    
    /**
     * Convierte el usuario a JSON incluyendo password
     * SOLO para persistencia interna
     * @returns {Object}
     */
    toJSONComplete() {
        return {
            id: this.id,
            nombre: this.nombre,
            email: this.email,
            password: this.password,
            rol: this.rol,
            fechaCreacion: this.fechaCreacion
        };
    }
}

module.exports = Usuario;
