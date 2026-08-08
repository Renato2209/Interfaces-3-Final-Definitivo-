const crypto = require('crypto');

const SALT = 'zegelsalt';

// Hashea una contrasena en texto plano usando scrypt (nativo de Node).
function hashPassword(passwordPlano) {
  return crypto.scryptSync(passwordPlano, SALT, 64).toString('hex');
}

// Compara una contrasena en texto plano contra el hash guardado.
function compararPassword(passwordPlano, hashGuardado) {
  const hashCalculado = hashPassword(passwordPlano);
  return crypto.timingSafeEqual(Buffer.from(hashCalculado), Buffer.from(hashGuardado));
}

module.exports = { hashPassword, compararPassword };
