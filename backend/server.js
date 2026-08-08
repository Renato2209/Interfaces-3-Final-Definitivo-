const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Logger simple de peticiones
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/usuarios', require('./routes/usuarios.routes'));
app.use('/api/cursos', require('./routes/cursos.routes'));

app.get('/', (req, res) => {
  res.json({ mensaje: 'API Gestion de Cursos y Usuarios - Zegel funcionando correctamente.' });
});

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Recurso no encontrado.' });
});

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
