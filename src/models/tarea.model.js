// Modelo de tareas con SQLite: es el ÚNICO lugar que lee y escribe los datos.
// Tiene las mismas funciones, parámetros y retornos que la versión en memoria,
// por eso el controlador y las rutas no cambiaron.
const db = require('../db/connection');

// SQLite guarda completada como 0/1; la API responde true/false.
function aTarea(fila) {
  if (!fila) return null;
  return {
    id: fila.id,
    titulo: fila.titulo,
    fechaLimite: fila.fechaLimite,
    completada: fila.completada === 1
  };
}

// Siempre con ? : los valores viajan aparte y no hay inyección SQL.
async function obtenerTodas() {
  return db.prepare('SELECT * FROM tareas ORDER BY id').all().map(aTarea);
}

async function obtenerPorId(id) {
  return aTarea(db.prepare('SELECT * FROM tareas WHERE id = ?').get(id));
}

async function crear({ titulo, fechaLimite }) {
  const resultado = db
    .prepare('INSERT INTO tareas (titulo, fechaLimite) VALUES (?, ?)')
    .run(titulo, fechaLimite ?? null);
  return obtenerPorId(Number(resultado.lastInsertRowid));
}

async function actualizar(id, { titulo, fechaLimite, completada }) {
  const actual = await obtenerPorId(id);
  if (!actual) return null;

  const nuevoTitulo = titulo ?? actual.titulo;
  const nuevaFecha = fechaLimite !== undefined ? fechaLimite : actual.fechaLimite;
  const nuevaCompletada = completada ?? actual.completada;

  db.prepare('UPDATE tareas SET titulo = ?, fechaLimite = ?, completada = ? WHERE id = ?')
    .run(nuevoTitulo, nuevaFecha, nuevaCompletada ? 1 : 0, id); // booleano → 0/1
  return obtenerPorId(id);
}

async function eliminar(id) {
  const resultado = db.prepare('DELETE FROM tareas WHERE id = ?').run(id);
  return resultado.changes > 0; // false = el id no existía
}

module.exports = { obtenerTodas, obtenerPorId, crear, actualizar, eliminar };
