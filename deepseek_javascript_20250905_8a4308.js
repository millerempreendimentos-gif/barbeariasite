const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

const JWT_SECRET = 'seu_segredo_jwt_aqui';

const registrar = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    // Verificar se usuário já existe
    const usuarioExistente = await Usuario.buscarPorEmail(email);
    if (usuarioExistente) {
      return res.status(400).json({ mensagem: 'Usuário já existe' });
    }

    // Criar usuário
    const usuario = await Usuario.criar(nome, email, senha);
    
    // Gerar token JWT
    const token = jwt.sign({ id: usuario.id }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      mensagem: 'Usuário criado com sucesso',
      token,
      usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email }
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    // Verificar se usuário existe
    const usuario = await Usuario.buscarPorEmail(email);
    if (!usuario) {
      return res.status(400).json({ mensagem: 'Credenciais inválidas' });
    }

    // Verificar senha
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(400).json({ mensagem: 'Credenciais inválidas' });
    }

    // Gerar token JWT
    const token = jwt.sign({ id: usuario.id }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      mensagem: 'Login bem-sucedido',
      token,
      usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, tipo: usuario.tipo }
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro no servidor', error: error.message });
  }
};

module.exports = { registrar, login };