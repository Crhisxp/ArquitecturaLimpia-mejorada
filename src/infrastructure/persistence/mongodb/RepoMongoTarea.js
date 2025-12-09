const mongoose = require('mongoose');
const ITareaRepository = require('../../../domain/repositories/ITareaRepository');
const Tarea = require('../../../domain/entities/Tarea');

// Esquema de Mongoose para Tareas
const tareaSchema = new mongoose.Schema({
  _id: String,
  titulo: { type: String, required: true },
  estado: { type: String, enum: ['pendiente', 'completada'], default: 'pendiente' },
  usuarioId: { type: String, required: true },
  fechaCreacion: { type: Date, default: Date.now }
}, {
  collection: 'tareas',
  versionKey: false
});

const TareaModel = mongoose.model('Tarea', tareaSchema);

class RepoMongoTarea extends ITareaRepository {
  /**
   * Guarda una tarea en MongoDB
   */
  async guardar(tarea) {
    const doc = new TareaModel({
      _id: tarea.id,
      titulo: tarea.titulo,
      estado: tarea.estado,
      usuarioId: tarea.usuarioId,
      fechaCreacion: tarea.fechaCreacion
    });
    
    await doc.save();
    return tarea;
  }

  /**
   * Lista todas las tareas
   */
  async listar() {
    const docs = await TareaModel.find().sort({ fechaCreacion: -1 });
    
    return docs.map(doc => new Tarea(
      doc._id,
      doc.titulo,
      doc.usuarioId,
      doc.estado,
      doc.fechaCreacion
    ));
  }

  /**
   * Busca una tarea por ID
   */
  async buscarPorId(id) {
    const doc = await TareaModel.findById(id);
    
    if (!doc) return null;
    
    return new Tarea(
      doc._id,
      doc.titulo,
      doc.usuarioId,
      doc.estado,
      doc.fechaCreacion
    );
  }

  /**
   * Lista tareas de un usuario específico
   */
  async listarPorUsuario(usuarioId) {
    const docs = await TareaModel.find({ usuarioId }).sort({ fechaCreacion: -1 });
    
    return docs.map(doc => new Tarea(
      doc._id,
      doc.titulo,
      doc.usuarioId,
      doc.estado,
      doc.fechaCreacion
    ));
  }

  /**
   * Filtra tareas por estado
   */
  async filtrarPorEstado(estado, usuarioId = null) {
    const filtro = { estado };
    
    if (usuarioId) {
      filtro.usuarioId = usuarioId;
    }
    
    const docs = await TareaModel.find(filtro).sort({ fechaCreacion: -1 });
    
    return docs.map(doc => new Tarea(
      doc._id,
      doc.titulo,
      doc.usuarioId,
      doc.estado,
      doc.fechaCreacion
    ));
  }

  /**
   * Busca tareas por título (búsqueda parcial)
   */
  async buscarPorTitulo(busqueda, usuarioId = null) {
    const filtro = {
      titulo: { $regex: busqueda, $options: 'i' } // Case insensitive
    };
    
    if (usuarioId) {
      filtro.usuarioId = usuarioId;
    }
    
    const docs = await TareaModel.find(filtro).sort({ fechaCreacion: -1 });
    
    return docs.map(doc => new Tarea(
      doc._id,
      doc.titulo,
      doc.usuarioId,
      doc.estado,
      doc.fechaCreacion
    ));
  }

  /**
   * Actualiza una tarea existente
   */
  async actualizar(tarea) {
    const resultado = await TareaModel.findByIdAndUpdate(
      tarea.id,
      {
        titulo: tarea.titulo,
        estado: tarea.estado
      },
      { new: true }
    );
    
    if (!resultado) {
      throw new Error('Tarea no encontrada para actualizar');
    }
    
    return tarea;
  }

  /**
   * Elimina una tarea por ID
   */
  async eliminar(id) {
    const resultado = await TareaModel.findByIdAndDelete(id);
    return resultado !== null;
  }

  /**
   * Elimina todas las tareas de un usuario (usado al eliminar usuario)
   */
  async eliminarPorUsuario(usuarioId) {
    await TareaModel.deleteMany({ usuarioId });
  }
}

module.exports = RepoMongoTarea;
