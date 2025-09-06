const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Rotas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/agendamentos', require('./routes/agendamentos'));
app.use('/api/usuarios', require('./routes/usuarios'));

// Inicializar banco de dados e servidor
db.init().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}).catch(err => {
  console.error('Erro ao inicializar o banco de dados:', err);
});