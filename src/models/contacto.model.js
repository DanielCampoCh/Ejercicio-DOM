// Modelo de contactos con SQLite: es el ÚNICO lugar que lee y escribe los datos.
// Mismas funciones que la versión en memoria: el controlador no cambió.
const db = require('../db/connection');

const CAMPOS = ['nombre', 'apellido', 'telefono', 'email', 'ciudad'];

async function obtenerTodos() {
  return db.prepare('SELECT * FROM contactos ORDER BY id').all().map(fila => ({ ...fila }));
}

async function obtenerPorId(id) {
  const fila = db.prepare('SELECT * FROM contactos WHERE id = ?').get(id);
  return fila ? { ...fila } : null;
}

async function crear({ nombre, apellido, telefono, email, ciudad }) {
  // El id lo asigna AUTOINCREMENT: si el cliente envió uno, no se usa.
  const resultado = db
    .prepare('INSERT INTO contactos (nombre, apellido, telefono, email, ciudad) VALUES (?, ?, ?, ?, ?)')
    .run(nombre, apellido ?? null, telefono, email ?? null, ciudad ?? null);
  return obtenerPorId(Number(resultado.lastInsertRowid));
}

async function actualizar(id, cambios) {
  const actual = await obtenerPorId(id);
  if (!actual) return null;

  // Lo que no se envía (undefined) conserva el valor actual.
  const valores = CAMPOS.map(campo => (cambios[campo] !== undefined ? cambios[campo] : actual[campo]));

  db.prepare('UPDATE contactos SET nombre = ?, apellido = ?, telefono = ?, email = ?, ciudad = ? WHERE id = ?')
    .run(...valores, id);
  return obtenerPorId(id);
}

async function eliminar(id) {
  const resultado = db.prepare('DELETE FROM contactos WHERE id = ?').run(id);
  return resultado.changes > 0;
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };
