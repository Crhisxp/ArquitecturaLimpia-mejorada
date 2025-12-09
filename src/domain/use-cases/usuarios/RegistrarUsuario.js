/**
 * CASO DE USO: Registrar Usuario
 * 
 * Registra un nuevo usuario en el sistema.
 * NUEVA FUNCIONALIDAD para autenticación.
 * 
 * RESPONSABILIDADES:
 * 1. Validar que el email no exista
 * 2. Hashear el password (usando bcrypt en infraestructura)
 * 3. Crear el usuario
 * 
 * NOTA: El hashing del password se hace en la infraestructura,
 * pero este caso de uso coordina la lógica de negocio.
 */

const Usuario = require('../../entities/Usuario');

class RegistrarUsuario {
    /**
     * @param {IUsuarioRepository} usuarioRepository 
     * @param {Object} passwordHasher - Servicio para hashear passwords (bcrypt)
     */
    constructor(usuarioRepository, passwordHasher) {
        this.usuarioRepository = usuarioRepository;
        this.passwordHasher = passwordHasher;
    }
    
    /**
     * Ejecuta el caso de uso
     * @param {Object} datos - Datos del usuario
     * @param {string} datos.nombre
     * @param {string} datos.email
     * @param {string} datos.password
     * @param {string} datos.rol - 'admin' o 'usuario' (opcional)
     * @returns {Promise<Usuario>} El usuario registrado (sin password)
     */
    async ejecutar(datos) {
        const { nombre, email, password, rol = 'usuario' } = datos;
        
        // Validaciones
        if (!nombre) {
            throw new Error('El nombre es obligatorio');
        }
        
        if (!email) {
            throw new Error('El email es obligatorio');
        }
        
        if (!password) {
            throw new Error('El password es obligatorio');
        }
        
        if (password.length < 6) {
            throw new Error('El password debe tener al menos 6 caracteres');
        }
        
        // Verificar que el email no exista
        const existe = await this.usuarioRepository.existeEmail(email);
        if (existe) {
            throw new Error('El email ya está registrado');
        }
        
        // Hashear el password
        const passwordHasheado = await this.passwordHasher.hash(password);
        
        // Generar ID único
        const id = Date.now() + Math.random().toString(36).substr(2, 9);
        
        // Crear entidad Usuario
        const usuario = new Usuario(id, nombre, email, passwordHasheado, rol);
        
        // Guardar en el repositorio
        const usuarioGuardado = await this.usuarioRepository.guardar(usuario);
        
        return usuarioGuardado;
    }
}

module.exports = RegistrarUsuario;
