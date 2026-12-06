// Modelo de tareas: es el ÚNICO lugar que lee y escribe los datos.
// No conoce req ni res. Por ahora los datos viven en memoria y se pierden
// al reiniciar el servidor; en la Parte B este archivo se reescribe con SQL
// y el controlador no cambia.

let tareas = [
  { id: 1, titulo: 'Aprender Express', fechaLimite: '2026-11-25', completada: false },
  { id: 2, titulo: 'Crear una API REST', fechaLimite: '2026-11-27', completada: false },
  { id: 3, titulo: 'Probar la API', fechaLimite: '2026-11-30', completada: false }
];
let siguienteId = 4;

// Las funciones son async a propósito: cuando se conecte una base de datos
// las respuestas serán promesas y el controlador ya está preparado.
async function obtenerTodas() {
  return tareas;
}

async function obtenerPorId(id) {
  return tareas.find(t => t.id === id) ?? null;
}

async function crear({ titulo, fechaLimite }) {
  const nueva = {
    id: siguienteId++,
    titulo,
    fechaLimite: fechaLimite ?? null,
    completada: false
  };
  tareas.push(nueva);
  return nueva;
}

async function actualizar(id, { titulo, fechaLimite, completada }) {
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) return null;

  tarea.titulo = titulo ?? tarea.titulo;
  tarea.fechaLimite = fechaLimite !== undefined ? fechaLimite : tarea.fechaLimite;
  tarea.completada = completada ?? tarea.completada;
  return tarea;
}

async function eliminar(id) {
  const indice = tareas.findIndex(t => t.id === id);
  if (indice === -1) return false;
  tareas.splice(indice, 1);
  return true;
}

module.exports = { obtenerTodas, obtenerPorId, crear, actualizar, eliminar };
