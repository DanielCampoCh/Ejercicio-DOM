// Rutas de contactos: solo asocian verbo + URL con una función del controlador.
const { Router } = require('express');
const controlador = require('../controllers/contactos.controller');

const router = Router();

router.get('/', controlador.listar);
router.get('/:id', controlador.obtener);
router.post('/', controlador.crear);
router.put('/:id', controlador.actualizar);
router.delete('/:id', controlador.eliminar);

module.exports = router;
