class UsuarioController {
  constructor(registrarUsuario, loginUsuario, listarUsuarios, eliminarUsuario) {
    this.registrarUsuario = registrarUsuario;
    this.loginUsuario = loginUsuario;
    this.listarUsuarios = listarUsuarios;
    this.eliminarUsuario = eliminarUsuario;
  }

  async registrar(req, res, next) {
    try {
      const { nombre, email, password, rol } = req.body;

      const usuario = await this.registrarUsuario.ejecutar({
        nombre,
        email,
        password,
        rol: rol || 'usuario' // Por defecto es 'usuario'
      });

      res.status(201).json({
        mensaje: 'Usuario registrado exitosamente',
        usuario
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      const resultado = await this.loginUsuario.ejecutar(email, password);

      res.status(200).json({
        mensaje: 'Login exitoso',
        token: resultado.token,
        usuario: resultado.usuario
      });
    } catch (error) {
      next(error);
    }
  }

  async listar(req, res, next) {
    try {
      // Solo admin puede listar usuarios (verificado por middleware)
      const usuarios = await this.listarUsuarios.ejecutar();

      res.status(200).json({
        total: usuarios.length,
        usuarios
      });
    } catch (error) {
      next(error);
    }
  }

  async eliminar(req, res, next) {
    try {
      const { id } = req.params;

      // Solo admin puede eliminar usuarios (verificado por middleware)
      await this.eliminarUsuario.ejecutar(id);

      res.status(200).json({
        mensaje: 'Usuario eliminado exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UsuarioController;
