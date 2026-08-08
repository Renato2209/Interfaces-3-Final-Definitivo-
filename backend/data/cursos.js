// Base de datos simulada de cursos.
// "imagen" usa Picsum Photos (servicio de fotos placeholder de uso libre) con una
// semilla fija por curso, para que cada uno tenga siempre la misma imagen.
module.exports = [
  {
    id: 1,
    nombre: 'Desarrollo de Interfaces 3',
    creditos: 4,
    profesor: 'Carlos Profesor',
    ciclo: '2025-II',
    descripcion: 'Angular avanzado: rutas, guards, servicios REST y autenticacion con JWT.',
    imagen: 'https://picsum.photos/seed/di3-angular/600/400'
  },
  {
    id: 2,
    nombre: 'Base de Datos II',
    creditos: 3,
    profesor: 'Carlos Profesor',
    ciclo: '2025-II',
    descripcion: 'Modelado avanzado, procedimientos almacenados y optimizacion de consultas.',
    imagen: 'https://picsum.photos/seed/base-datos-2/600/400'
  },
  {
    id: 3,
    nombre: 'Programación Web',
    creditos: 4,
    profesor: 'Carlos Profesor',
    ciclo: '2025-II',
    descripcion: 'Fundamentos de HTML, CSS y JavaScript para el desarrollo de aplicaciones web.',
    imagen: 'https://picsum.photos/seed/programacion-web/600/400'
  },
  {
    id: 4,
    nombre: 'Desarrollo Backend con Node.js',
    creditos: 4,
    profesor: 'Carlos Profesor',
    ciclo: '2025-II',
    descripcion: 'Construccion de APIs REST con Express, autenticacion y buenas practicas.',
    imagen: 'https://picsum.photos/seed/nodejs-backend/600/400'
  },
  {
    id: 5,
    nombre: 'Patrones de Diseño de Software',
    creditos: 3,
    profesor: 'Ana Estudiante',
    ciclo: '2025-II',
    descripcion: 'Principios SOLID y patrones creacionales, estructurales y de comportamiento.',
    imagen: 'https://picsum.photos/seed/patrones-diseno/600/400'
  },
  {
    id: 6,
    nombre: 'Metodologías Ágiles',
    creditos: 2,
    profesor: 'Carlos Profesor',
    ciclo: '2025-II',
    descripcion: 'Scrum, Kanban y gestion de proyectos de software en equipos agiles.',
    imagen: 'https://picsum.photos/seed/metodologias-agiles/600/400'
  },
  {
    id: 7,
    nombre: 'Seguridad en Aplicaciones Web',
    creditos: 3,
    profesor: 'Carlos Profesor',
    ciclo: '2025-II',
    descripcion: 'OWASP Top 10, autenticacion segura, JWT, OAuth2 y buenas practicas.',
    imagen: 'https://picsum.photos/seed/seguridad-web/600/400'
  },
  {
    id: 8,
    nombre: 'Desarrollo Móvil con Ionic',
    creditos: 4,
    profesor: 'Carlos Profesor',
    ciclo: '2025-II',
    descripcion: 'Aplicaciones hibridas multiplataforma usando Angular e Ionic Framework.',
    imagen: 'https://picsum.photos/seed/ionic-movil/600/400'
  }
];
