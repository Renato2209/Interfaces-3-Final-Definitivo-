// Base de datos simulada de usuarios (en memoria).
// La contrasena esta hasheada con crypto.scryptSync (modulo nativo de Node, sin dependencias externas).
// Password en texto plano de TODOS los usuarios de prueba: 123456

module.exports = [
  {
    id: 1,
    nombre: 'Administrador General',
    email: 'admin@zegel.edu.pe',
    password: '14eb5abbb0c3d012bd1d43d62b6e001a956f1d97e2792096b4f4697a67c3fd8377661f4cc1cf4ba47fd40072c144f71241657a60ce0ac6eef7a57fe06394d880',
    rol: 'admin'
  },
  {
    id: 2,
    nombre: 'Carlos Profesor',
    email: 'profesor@zegel.edu.pe',
    password: '14eb5abbb0c3d012bd1d43d62b6e001a956f1d97e2792096b4f4697a67c3fd8377661f4cc1cf4ba47fd40072c144f71241657a60ce0ac6eef7a57fe06394d880',
    rol: 'profesor'
  },
  {
    id: 3,
    nombre: 'Ana Estudiante',
    email: 'estudiante@zegel.edu.pe',
    password: '14eb5abbb0c3d012bd1d43d62b6e001a956f1d97e2792096b4f4697a67c3fd8377661f4cc1cf4ba47fd40072c144f71241657a60ce0ac6eef7a57fe06394d880',
    rol: 'estudiante'
  }
];
