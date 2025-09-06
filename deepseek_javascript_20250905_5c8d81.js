const { db } = require('../config/database');

class Agendamento {
  static async criar(cliente_id, servico, data, horario, observacoes = '') {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO agendamentos (cliente_id, servico, data, horario, observacoes) VALUES (?, ?, ?, ?, ?)',
        [cliente_id, servico, data, horario, observacoes],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, cliente_id, servico, data, horario, observacoes, status: 'pendente' });
        }
      );
    });
  }

  static async listarPorUsuario(cliente_id) {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM agendamentos WHERE cliente_id = ? ORDER BY data, horario', [cliente_id], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static async listarTodos() {
    return new Promise((resolve, reject) => {
      db.all(`SELECT a.*, u.nome as cliente_nome 
              FROM agendamentos a 
              JOIN usuarios u ON a.cliente_id = u.id 
              ORDER BY a.data, a.horario`, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static async atualizarStatus(id, status) {
    return new Promise((resolve, reject) => {
      db.run('UPDATE agendamentos SET status = ? WHERE id = ?', [status, id], function(err) {
        if (err) reject(err);
        else resolve({ changes: this.changes });
      });
    });
  }

  static async verificarDisponibilidade(data, horario) {
    return new Promise((resolve, reject) => {
      db.get('SELECT id FROM agendamentos WHERE data = ? AND horario = ? AND status != "cancelado"', 
        [data, horario], (err, row) => {
        if (err) reject(err);
        else resolve(!row); // Disponível se não encontrar agendamento
      });
    });
  }
}

module.exports = Agendamento;