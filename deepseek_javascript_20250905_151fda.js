// Exemplo de função para fazer agendamento no frontend
async function fazerAgendamento(agendamentoData) {
  const token = localStorage.getItem('token'); // Ou onde você armazena o token
  
  const response = await fetch('http://localhost:5000/api/agendamentos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(agendamentoData)
  });
  
  return await response.json();
}