class TareaController {
  constructor(crearTarea, listarTareas, completarTarea, editarTarea, eliminarTarea, filtrarTareas) {
    this.crearTarea = crearTarea;
    this.listarTareas = listarTareas;
    this.completarTarea = completarTarea;
    this.editarTarea = editarTarea;
    this.eliminarTarea = eliminarTarea;
    this.filtrarTareas = filtrarTareas;
  }

  async crear(req, res, next) {
    try {
      const { titulo } = req.body;
      const usuarioId = req.usuario.id;

      const tarea = await this.crearTarea.ejecutar(titulo, usuarioId);
      
      res.status(201).json({
        mensaje: 'Tarea creada exitosamente',
        tarea
      });
    } catch (error) {
      next(error);
    }
  }

  async listar(req, res, next) {
    try {
      const usuarioId = req.usuario.id;
      const esAdmin = req.usuario.rol === 'admin';

      // Si es admin y no hay filtros, puede ver todas las tareas
      const tareas = await this.listarTareas.ejecutar(
        esAdmin && !req.query.estado && !req.query.busqueda ? null : usuarioId
      );

      res.status(200).json({
        total: tareas.length,
        tareas
      });
    } catch (error) {
      next(error);
    }
  }

  async completar(req, res, next) {
    try {
      const { id } = req.params;
      const usuarioId = req.usuario.id;
      const esAdmin = req.usuario.rol === 'admin';

      const tarea = await this.completarTarea.ejecutar(id, usuarioId, esAdmin);

      res.status(200).json({
        mensaje: 'Tarea completada exitosamente',
        tarea
      });
    } catch (error) {
      next(error);
    }
  }

  async editar(req, res, next) {
    try {
      const { id } = req.params;
      const { titulo: nuevoTitulo } = req.body;
      const usuarioId = req.usuario.id;
      const esAdmin = req.usuario.rol === 'admin';

      const tarea = await this.editarTarea.ejecutar(id, nuevoTitulo, usuarioId, esAdmin);

      res.status(200).json({
        mensaje: 'Tarea editada exitosamente',
        tarea
      });
    } catch (error) {
      next(error);
    }
  }

  async eliminar(req, res, next) {
    try {
      const { id } = req.params;
      const usuarioId = req.usuario.id;
      const esAdmin = req.usuario.rol === 'admin';

      await this.eliminarTarea.ejecutar(id, usuarioId, esAdmin);

      res.status(200).json({
        mensaje: 'Tarea eliminada exitosamente'
      });
    } catch (error) {
      next(error);
    }
  }

  async filtrar(req, res, next) {
    try {
      const { estado, busqueda } = req.query;
      const usuarioId = req.usuario.id;

      const filtros = {};
      if (estado) filtros.estado = estado;
      if (busqueda) filtros.busqueda = busqueda;

      const tareas = await this.filtrarTareas.ejecutar(filtros, usuarioId);

      res.status(200).json({
        total: tareas.length,
        filtros: filtros,
        tareas
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = TareaController;
