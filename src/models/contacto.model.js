// Modelo de contactos: es el ÚNICO lugar que lee y escribe los datos.
// No conoce req ni res. Datos en memoria (se pierden al reiniciar).
// Los contactos de ejemplo son inventados.

let contactos = [
  { id: 1, nombre: 'Ana', apellido: 'Gómez', telefono: '3001234567', email: 'ana.gomez@correo.com', ciudad: 'Cali' },
  { id: 2, nombre: 'Carlos', apellido: 'Ruiz', telefono: '3109876543', email: 'carlos.ruiz@correo.com', ciudad: 'Palmira' },
  { id: 3, nombre: 'Laura', apellido: 'Martínez', telefono: '6024455667', email: null, ciudad: 'Cali' }
];
let siguienteId = 4;

async function obtenerTodos() {
  return contactos;
}

async function obtenerPorId(id) {
  return contactos.find(c => c.id === id) ?? null;
}

async function crear({ nombre, apellido, telefono, email, ciudad }) {
  // El id lo genera el servidor: si el cliente envía uno, no se usa.
  const nuevo = {
    id: siguienteId++,
    nombre,
    apellido: apellido ?? null,
    telefono,
    email: email ?? null,
    ciudad: ciudad ?? null
  };
  contactos.push(nuevo);
  return nuevo;
}

async function actualizar(id, cambios) {
  const contacto = contactos.find(c => c.id === id);
  if (!contacto) return null;

  for (const campo of ['nombre', 'apellido', 'telefono', 'email', 'ciudad']) {
    if (cambios[campo] !== undefined) contacto[campo] = cambios[campo];
  }
  return contacto;
}

async function eliminar(id) {
  const indice = contactos.findIndex(c => c.id === id);
  if (indice === -1) return false;
  contactos.splice(indice, 1);
  return true;
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };
