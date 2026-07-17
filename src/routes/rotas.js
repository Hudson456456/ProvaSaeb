const express = require('express');
const router = express.Router();
const AlmoxarifadoController = require('../controllers/AlmoxarifadoController');

router.get('/produtos', AlmoxarifadoController.listarTodos);
router.post('/produtos', AlmoxarifadoController.cadastrar);
router.get('/produtos/categorias', AlmoxarifadoController.valorPorCategoria);

module.exports = router;