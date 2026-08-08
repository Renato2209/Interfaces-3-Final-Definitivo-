const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const usuarios = require('../data/usuarios');
const { compararPassword } = require('../utils');
const { JWT_SECRET } = require('../middleware/auth.middleware');

const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '2h';

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ mensaje: 'Email y password son obligatorios.' });
  }

  const usuario = usuarios.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!usuario || !compararPassword(password, usuario.password)) {
    return res.status(401).json({ mensaje: 'Credenciales invalidas.' });
  }

  const payload = {
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol
  };

  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

  return res.json({
    token,
    usuario: payload
  });
});

// GET /api/auth/perfil  (ruta protegida de ejemplo)
const { autenticarToken } = require('../middleware/auth.middleware');
router.get('/perfil', autenticarToken, (req, res) => {
  res.json({ usuario: req.usuario });
});

module.exports = router;
