// Conexión a SQLite: se abre UNA sola vez al arrancar el servidor y todos
// los modelos reutilizan la misma conexión.
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

// La base de datos vive en <raíz del proyecto>/data/app.db (no se sube a GitHub)
const carpetaDatos = path.join(__dirname, '..', '..', 'data');
fs.mkdirSync(carpetaDatos, { recursive: true });

const db = new DatabaseSync(path.join(carpetaDatos, 'app.db'));

// ¿Ya existían las tablas? (sqlite_master es el índice interno de SQLite)
const existeTabla = nombre =>
  db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").get(nombre) !== undefined;

const existiaTareas = existeTabla('tareas');
const existiaContactos = existeTabla('contactos');

// Crear las tablas (si no existen) leyendo schema.sql
db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));

// Datos iniciales SOLO cuando la tabla se acaba de crear. Si se revisara
// "tabla vacía", al borrar todo por la API y reiniciar, los ejemplos volverían.
if (!existiaTareas) {
  const insertar = db.prepare('INSERT INTO tareas (titulo, fechaLimite) VALUES (?, ?)');
  insertar.run('Aprender Express', '2026-11-25');
  insertar.run('Crear una API REST', '2026-11-27');
  insertar.run('Conectar una base de datos', '2026-11-29');
}

if (!existiaContactos) {
  // Contactos inventados
  const insertar = db.prepare(
    'INSERT INTO contactos (nombre, apellido, telefono, email, ciudad) VALUES (?, ?, ?, ?, ?)'
  );
  insertar.run('Ana', 'Gómez', '3001234567', 'ana.gomez@correo.com', 'Cali');
  insertar.run('Carlos', 'Ruiz', '3109876543', 'carlos.ruiz@correo.com', 'Palmira');
  insertar.run('Laura', 'Martínez', '6024455667', null, 'Cali');
}

module.exports = db;
