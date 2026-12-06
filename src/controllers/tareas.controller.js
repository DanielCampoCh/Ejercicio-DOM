// Controlador de tareas: lee req, valida, llama al modelo y elige el código
// de estado. No sabe dónde se guardan los datos.
const Tarea = require('../models/tarea.model');

// Number (y no parseInt) para que '1abc' no se convierta en 1.
const leerId = req => Number(req.params.id);

const esTextoNoVacio = valor => typeof valor === 'string' && valor.trim() !== '';

// Devuelve el mensaje de error, o null si los datos son válidos.
// parcial = true en el PUT, donde los campos son opcionales.
function validar({ titulo, fechaLimite, completada }, parcial) {
  if (!parcial || titulo !== undefined) {
    if (!esTextoNoVacio(titulo)) return 'El campo "titulo" es obligatorio y debe ser un texto no vacío';
  }
  if (completada !== undefined && typeof completada !== 'boolean') {
    return 'El campo "completada" debe ser booleano (true o false)';
  }
  if (fechaLimite !== undefined && fechaLimite !== null && typeof fechaLimite !== 'string') {
    return 'El campo "fechaLimite" debe ser un texto con formato AAAA-MM-DD o null';
  }
  return null;
}

async function listar(req, res) {
  res.json(await Tarea.obtenerTodas());
}

async function obtener(req, res) {
  const tarea = await Tarea.obtenerPorId(leerId(req));
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(tarea);
}

async function crear(req, res) {
  const datos = req.body ?? {};
  const error = validar(datos, false);
  if (error) return res.status(400).json({ error });

  const nueva = await Tarea.crear({
    titulo: datos.titulo.trim(),
    fechaLimite: datos.fechaLimite || null
  });
  res.status(201).json(nueva);
}

async function actualizar(req, res) {
  const datos = req.body ?? {};
  const error = validar(datos, true);
  if (error) return res.status(400).json({ error });

  const tarea = await Tarea.actualizar(leerId(req), {
    titulo: datos.titulo?.trim(),
    fechaLimite: datos.fechaLimite === '' ? null : datos.fechaLimite,
    completada: datos.completada
  });
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(tarea);
}

async function eliminar(req, res) {
  const eliminada = await Tarea.eliminar(leerId(req));
  if (!eliminada) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.status(204).send();
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
