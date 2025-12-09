/**
 * CASO DE USO: Login Usuario
 * 
 * Autentica un usuario y genera un token JWT.
 * NUEVA FUNCIONALIDAD para autenticación.
 * 
 * RESPONSABILIDADES:
 * 1. Buscar usuario por email
 * 2. Verificar password
 * 3. Generar token JWT
 */

class LoginUsuario {
    /**
     * @param {IUsuarioRepository} usuarioRepository 
     * @param {Object} passwordHasher - Servicio para verificar passwords (bcrypt)
     * @param {Object} jwtService - Servicio para generar tokens JWT
     */
    constructor(usuarioRepository, passwordHasher, jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordHasher = passwordHasher;
        this.jwtService = jwtService;
    }
    
    /**
     * Ejecuta el caso de uso
     * @param {string} email 
     * @param {string} password 
     * @returns {Promise<Object>} { token, usuario }
     */
    async ejecutar(email, password) {
        // Validaciones
        if (!email) {
            throw new Error('El email es obligatorio');
        }
        
        if (!password) {
            throw new Error('El password es obligatorio');
        }
        
        // Buscar usuario por email
        const usuario = await this.usuarioRepository.buscarPorEmail(email);
        
        if (!usuario) {
            throw new Error('Credenciales inválidas');
        }
        
        // Verificar password
        const passwordValido = await this.passwordHasher.compare(password, usuario.password);
        
        if (!passwordValido) {
            throw new Error('Credenciales inválidas');
        }
        
        // Generar token JWT
        const token = this.jwtService.generarToken({
            id: usuario.id,
            email: usuario.email,
            rol: usuario.rol
        });
        
        // Retornar token y usuario (sin password)
        return {
            token,
            usuario: usuario.toJSON()
        };
    }
}

module.exports = LoginUsuario;
