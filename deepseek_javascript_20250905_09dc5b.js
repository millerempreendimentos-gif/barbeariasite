const express = require('express');
const { autenticar, isAdmin } = require('../middleware/auth');
const router = express.Router();

// Rota para obter perfil do usuário
router.get('/perfil', autenticar, (req, res) => {
  res.json(req.usuario);
});

module.exports = router;