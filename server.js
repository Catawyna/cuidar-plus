const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Servir ficheiros estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Rota para o inquérito (raiz)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'survey.html'));
});

// Rota para o aplicativo
app.get('/app.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'app.html'));
});

// Rota para o dashboard
app.get('/dashboard.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// Rota para o dashboard (sem .html)
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// Rota para o aplicativo (sem .html)
app.get('/app', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'app.html'));
});

// API para recolher dados do inquérito
app.post('/api/submit', express.json(), (req, res) => {
  const data = req.body;
  const timestamp = new Date().toISOString();
  
  // Guardar em ficheiro CSV
  const csvPath = path.join(__dirname, 'respostas.csv');
  let csvLine = `${timestamp}`;
  
  // Adicionar todos os campos
  for (const key in data) {
    csvLine += `,${data[key]}`;
  }
  csvLine += '\n';
  
  fs.appendFileSync(csvPath, csvLine);
  
  res.json({ success: true, message: 'Resposta guardada com sucesso' });
});

// API para obter dados do dashboard
app.get('/api/analytics', (req, res) => {
  const csvPath = path.join(__dirname, 'respostas.csv');
  
  if (!fs.existsSync(csvPath)) {
    return res.json({
      totalRespostas: 0,
      respostas: []
    });
  }
  
  const data = fs.readFileSync(csvPath, 'utf8');
  const linhas = data.trim().split('\n');
  
  res.json({
    totalRespostas: linhas.length,
    respostas: linhas.slice(-10) // Últimas 10 respostas
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor Cuidar+ permanente ativo em porta ${PORT}`);
  console.log(`📱 Aplicativo: http://localhost:${PORT}/app.html`);
  console.log(`📋 Inquérito: http://localhost:${PORT}`);
  console.log(`📊 Dashboard: http://localhost:${PORT}/dashboard`);
});
