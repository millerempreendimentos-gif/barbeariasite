const { db } = require('../config/database');
const bcrypt = require('bcryptjs');

class Usuario {
  static async criar(nome, email, senha, tipo = 'cliente') {
    const senhaHash = await bcrypt.hash(senha, 10);
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO usuarios (nome, email, senha, tipo) VALUES (?, ?, ?, ?)',
        [nome, email, senhaHash, tipo],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, nome, email, tipo });
        }
      );
    });
  }

  static async buscarPorEmail(email) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM usuarios WHERE email = ?', [email], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static async buscarPorId(id) {
    return new Promise((resolve, reject) => {
      db.get('SELECT id, nome, email, tipo FROM usuarios WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }
}

module.exports = Usuario;