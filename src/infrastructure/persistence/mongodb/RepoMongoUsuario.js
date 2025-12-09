const mongoose = require('mongoose');
const IUsuarioRepository = require('../../../domain/repositories/IUsuarioRepository');
const Usuario = require('../../../domain/entities/Usuario');

// Esquema de Mongoose para Usuarios
const usuarioSchema = new mongoose.Schema({
  _id: String,
  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  rol: { type: String, enum: ['admin', 'usuario'], default: 'usuario' },
  fechaCreacion: { type: Date, default: Date.now }
}, {
  collection: 'usuarios',
  versionKey: false
});

// Índice único para email
usuarioSchema.index({ email: 1 }, { unique: true });

const UsuarioModel = mongoose.model('Usuario', usuarioSchema);

class RepoMongoUsuario extends IUsuarioRepository {
  /**
   * Guarda un usuario en MongoDB
   */
  async guardar(usuario) {
    const doc = new UsuarioModel({
      _id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      password: usuario.password,
      rol: usuario.rol,
      fechaCreacion: usuario.fechaCreacion
    });
    
    await doc.save();
    return usuario.toJSON(); // Retorna sin password
  }

  /**
   * Lista todos los usuarios (sin passwords)
   */
  async listar() {
    const docs = await UsuarioModel.find().sort({ fechaCreacion: -1 });
    
    return docs.map(doc => {
      const usuario = new Usuario(
        doc._id,
        doc.nombre,
        doc.email,
        doc.password,
        doc.rol,
        doc.fechaCreacion
      );
      return usuario.toJSON(); // Sin password
    });
  }

  /**
   * Busca un usuario por ID
   * Retorna la entidad Usuario completa (CON password para validaciones internas)
   */
  async buscarPorId(id) {
    const doc = await UsuarioModel.findById(id);
    
    if (!doc) return null;
    
    return new Usuario(
      doc._id,
      doc.nombre,
      doc.email,
      doc.password,
      doc.rol,
      doc.fechaCreacion
    );
  }

  /**
   * Busca un usuario por email
   * IMPORTANTE: Retorna el usuario CON password (para verificar en login)
   */
  async buscarPorEmail(email) {
    const doc = await UsuarioModel.findOne({ email: email.toLowerCase() });
    
    if (!doc) return null;
    
    return new Usuario(
      doc._id,
      doc.nombre,
      doc.email,
      doc.password,
      doc.rol,
      doc.fechaCreacion
    );
  }

  /**
   * Verifica si existe un email
   */
  async existeEmail(email) {
    const count = await UsuarioModel.countDocuments({ email: email.toLowerCase() });
    return count > 0;
  }

  /**
   * Actualiza un usuario
   */
  async actualizar(usuario) {
    const resultado = await UsuarioModel.findByIdAndUpdate(
      usuario.id,
      {
        nombre: usuario.nombre,
        email: usuario.email,
        password: usuario.password,
        rol: usuario.rol
      },
      { new: true }
    );
    
    if (!resultado) {
      throw new Error('Usuario no encontrado para actualizar');
    }
    
    return usuario.toJSON();
  }

  /**
   * Elimina un usuario por ID
   */
  async eliminar(id) {
    const resultado = await UsuarioModel.findByIdAndDelete(id);
    return resultado !== null;
  }

  /**
   * Cuenta el total de usuarios
   */
  async contar() {
    return await UsuarioModel.countDocuments();
  }
}

module.exports = RepoMongoUsuario;
