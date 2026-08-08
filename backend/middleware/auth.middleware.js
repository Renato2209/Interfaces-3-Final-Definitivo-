const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'clave_secreta_super_segura_zegel_2025';

/**
 * Middleware de autenticacion.
 * Verifica que la peticion incluya un token JWT valido en el header Authorization: Bearer <token>
 */
function autenticarToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ mensaje: 'Acceso denegado. No se proporciono token.' });
  }

  jwt.verify(token, JWT_SECRET, (err, payload) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ mensaje: 'El token ha expirado. Vuelve a iniciar sesion.' });
      }
      return res.status(403).json({ mensaje: 'Token invalido.' });
    }
    req.usuario = payload; // { id, email, rol, nombre }
    next();
  });
}

/**
 * Middleware de autorizacion por roles.
 * Uso: autorizarRoles('admin', 'profesor')
 */
function autorizarRoles(...rolesPermitidos) {
  return (req, res, next) => {
    if (!req.usuario || !rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({ mensaje: 'No tienes permisos para realizar esta accion.' });
    }
    next();
  };
}

module.exports = { autenticarToken, autorizarRoles, JWT_SECRET };
