const Agendamento = require('../models/Agendamento');

const criar = async (req, res) => {
  try {
    const { servico, data, horario, observacoes } = req.body;
    const cliente_id = req.usuario.id;

    // Verificar disponibilidade
    const disponivel = await Agendamento.verificarDisponibilidade(data, horario);
    if (!disponivel) {
      return res.status(400).json({ mensagem: 'Horário indisponível' });
    }

    const agendamento = await Agendamento.criar(cliente_id, servico, data, horario, observacoes);
    res.status(201).json({ mensagem: 'Agendamento criado com sucesso', agendamento });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao criar agendamento', error: error.message });
  }
};

const listarMeusAgendamentos = async (req, res) => {
  try {
    const agendamentos = await Agendamento.listarPorUsuario(req.usuario.id);
    res.json(agendamentos);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar agendamentos', error: error.message });
  }
};

const listarTodos = async (req, res) => {
  try {
    const agendamentos = await Agendamento.listarTodos();
    res.json(agendamentos);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar agendamentos', error: error.message });
  }
};

const atualizarStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const result = await Agendamento.atualizarStatus(id, status);
    if (result.changes === 0) {
      return res.status(404).json({ mensagem: 'Agendamento não encontrado' });
    }

    res.json({ mensagem: 'Status atualizado com sucesso' });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao atualizar status', error: error.message });
  }
};

const verificarDisponibilidade = async (req, res) => {
  try {
    const { data, horario } = req.query;
    const disponivel = await Agendamento.verificarDisponibilidade(data, horario);
    res.json({ disponivel });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao verificar disponibilidade', error: error.message });
  }
};

module.exports = { criar, listarMeusAgendamentos, listarTodos, atualizarStatus, verificarDisponibilidade };