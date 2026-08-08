const express = require('express');
const router = express.Router();

const usuarios = require('../data/usuarios');
const { autenticarToken, autorizarRoles } = require('../middleware/auth.middleware');
const { hashPassword } = require('../utils');

// Todas las rutas de este archivo requieren estar autenticado
router.use(autenticarToken);

// GET /api/usuarios - listar (cualquier usuario autenticado puede ver)
router.get('/', (req, res) => {
  const listado = usuarios.map(({ password, ...resto }) => resto);
  res.json(listado);
});

// GET /api/usuarios/:id
router.get('/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === Number(req.params.id));
  if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado.' });
  const { password, ...resto } = usuario;
  res.json(resto);
});

// POST /api/usuarios - crear (solo admin)
router.post('/', autorizarRoles('admin'), (req, res) => {
  const { nombre, email, password, rol } = req.body;
  if (!nombre || !email || !password || !rol) {
    return res.status(400).json({ mensaje: 'nombre, email, password y rol son obligatorios.' });
  }
  const nuevoId = usuarios.length ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;
  const nuevoUsuario = { id: nuevoId, nombre, email, password: hashPassword(password), rol };
  usuarios.push(nuevoUsuario);
  const { password: _p, ...resto } = nuevoUsuario;
  res.status(201).json(resto);
});

// PUT /api/usuarios/:id - actualizar (solo admin)
router.put('/:id', autorizarRoles('admin'), (req, res) => {
  const usuario = usuarios.find(u => u.id === Number(req.params.id));
  if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado.' });

  const { nombre, email, rol, password } = req.body;
  if (nombre) usuario.nombre = nombre;
  if (email) usuario.email = email;
  if (rol) usuario.rol = rol;
  if (password) usuario.password = hashPassword(password);

  const { password: _p, ...resto } = usuario;
  res.json(resto);
});

// DELETE /api/usuarios/:id - eliminar (solo admin)
router.delete('/:id', autorizarRoles('admin'), (req, res) => {
  const index = usuarios.findIndex(u => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ mensaje: 'Usuario no encontrado.' });
  usuarios.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
