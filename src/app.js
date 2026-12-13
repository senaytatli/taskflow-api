const express = require('express');
const taskRoutes = require('./routes/tasks');
const logger = require('./middleware/logger');

const app = express();

app.use(logger);
app.use(express.json());
app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'TaskFlow API çalışıyor.' });
});

// Bozuk JSON gönderildiğinde anlaşılır bir cevap dönelim.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Geçerli bir JSON gönderin.' });
  }
  console.error(err);
  res.status(500).json({ message: 'Sunucuda bir hata oluştu.' });
});

module.exports = app;
