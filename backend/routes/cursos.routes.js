const express = require('express');
const router = express.Router();

const cursos = require('../data/cursos');
const { autenticarToken, autorizarRoles } = require('../middleware/auth.middleware');

router.use(autenticarToken);

// GET /api/cursos
router.get('/', (req, res) => {
  res.json(cursos);
});

// GET /api/cursos/:id
router.get('/:id', (req, res) => {
  const curso = cursos.find(c => c.id === Number(req.params.id));
  if (!curso) return res.status(404).json({ mensaje: 'Curso no encontrado.' });
  res.json(curso);
});

// POST /api/cursos - crear (admin y profesor)
router.post('/', autorizarRoles('admin', 'profesor'), (req, res) => {
  const { nombre, creditos, profesor, ciclo, imagen, descripcion } = req.body;
  if (!nombre || !creditos || !profesor || !ciclo) {
    return res.status(400).json({ mensaje: 'nombre, creditos, profesor y ciclo son obligatorios.' });
  }
  const nuevoId = cursos.length ? Math.max(...cursos.map(c => c.id)) + 1 : 1;
  const nuevoCurso = {
    id: nuevoId,
    nombre,
    creditos,
    profesor,
    ciclo,
    descripcion: descripcion || '',
    imagen: imagen || `https://picsum.photos/seed/curso-${nuevoId}/600/400`
  };
  cursos.push(nuevoCurso);
  res.status(201).json(nuevoCurso);
});

// PUT /api/cursos/:id - actualizar (admin y profesor)
router.put('/:id', autorizarRoles('admin', 'profesor'), (req, res) => {
  const curso = cursos.find(c => c.id === Number(req.params.id));
  if (!curso) return res.status(404).json({ mensaje: 'Curso no encontrado.' });

  const { nombre, creditos, profesor, ciclo, imagen, descripcion } = req.body;
  if (nombre) curso.nombre = nombre;
  if (creditos) curso.creditos = creditos;
  if (profesor) curso.profesor = profesor;
  if (ciclo) curso.ciclo = ciclo;
  if (imagen) curso.imagen = imagen;
  if (descripcion !== undefined) curso.descripcion = descripcion;

  res.json(curso);
});

// DELETE /api/cursos/:id - eliminar (solo admin)
router.delete('/:id', autorizarRoles('admin'), (req, res) => {
  const index = cursos.findIndex(c => c.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ mensaje: 'Curso no encontrado.' });
  cursos.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
