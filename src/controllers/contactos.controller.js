// Controlador de contactos: lee req, valida, llama al modelo y elige el
// código de estado. No sabe dónde se guardan los datos.
const Contacto = require('../models/contacto.model');

const leerId = req => Number(req.params.id);

const TELEFONO_VALIDO = /^\d{7,10}$/;

const vacio = valor => valor === undefined || valor === null || valor === '';

// Pasa a texto sin espacios sobrantes; '' y null quedan como null.
function limpiar(valor) {
  if (valor === undefined) return undefined;
  if (valor === null) return null;
  const texto = String(valor).trim();
  return texto === '' ? null : texto;
}

// Devuelve el mensaje de error, o null si los datos son válidos.
// parcial = true en el PUT: solo se validan los campos que lleguen.
function validar(datos, parcial) {
  const { nombre, telefono, email, apellido, ciudad } = datos;

  if (!parcial || nombre !== undefined) {
    if (typeof nombre !== 'string' || nombre.trim() === '') {
      return 'Falta el campo "nombre" (obligatorio, texto no vacío)';
    }
  }
  if (!parcial || telefono !== undefined) {
    if (vacio(telefono)) return 'Falta el campo "telefono" (obligatorio)';
    if (!TELEFONO_VALIDO.test(String(telefono).trim())) {
      return 'El campo "telefono" debe tener solo dígitos, entre 7 y 10';
    }
  }
  if (!vacio(email) && (typeof email !== 'string' || !email.includes('@'))) {
    return 'El campo "email" debe contener @';
  }
  for (const [campo, valor] of Object.entries({ apellido, ciudad })) {
    if (!vacio(valor) && typeof valor !== 'string') return `El campo "${campo}" debe ser texto`;
  }
  return null;
}

// Solo se toman los campos conocidos: si llega "id" en el body, se ignora.
function camposDe(datos) {
  return {
    nombre: limpiar(datos.nombre),
    apellido: limpiar(datos.apellido),
    telefono: limpiar(datos.telefono),
    email: limpiar(datos.email),
    ciudad: limpiar(datos.ciudad)
  };
}

async function listar(req, res) {
  res.json(await Contacto.obtenerTodos());
}

async function obtener(req, res) {
  const contacto = await Contacto.obtenerPorId(leerId(req));
  if (!contacto) return res.status(404).json({ error: 'Contacto no encontrado' });
  res.json(contacto);
}

async function crear(req, res) {
  const datos = req.body ?? {};
  const error = validar(datos, false);
  if (error) return res.status(400).json({ error });

  const nuevo = await Contacto.crear(camposDe(datos));
  res.status(201).json(nuevo);
}

async function actualizar(req, res) {
  const datos = req.body ?? {};
  const error = validar(datos, true);
  if (error) return res.status(400).json({ error });

  const contacto = await Contacto.actualizar(leerId(req), camposDe(datos));
  if (!contacto) return res.status(404).json({ error: 'Contacto no encontrado' });
  res.json(contacto);
}

async function eliminar(req, res) {
  const eliminado = await Contacto.eliminar(leerId(req));
  if (!eliminado) return res.status(404).json({ error: 'Contacto no encontrado' });
  res.status(204).send();
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
