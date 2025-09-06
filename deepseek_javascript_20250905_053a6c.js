const express = require('express');
const { criar, listarMeusAgendamentos, listarTodos, atualizarStatus, verificarDisponibilidade } = require('../controllers/agendamentoController');
const { autenticar, isAdmin } = require('../middleware/auth');
const router = express.Router();

router.post('/', autenticar, criar);
router.get('/meus', autenticar, listarMeusAgendamentos);
router.get('/disponibilidade', verificarDisponibilidade);

// Rotas administrativas
router.get('/', autenticar, isAdmin, listarTodos);
router.patch('/:id/status', autenticar, isAdmin, atualizarStatus);

module.exports = router;