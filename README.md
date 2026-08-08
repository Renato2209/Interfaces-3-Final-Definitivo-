# Sistema de Gestión de Cursos y Usuarios — Desarrollo de Interfaces 3

SPA en Angular con backend Node/Express que implementa login con JWT, guards de
autenticación y roles, enrutamiento con lazy loading, y consumo de una API REST
(GET, POST, PUT, DELETE) para gestionar cursos y usuarios.

## Estructura del repositorio

```
/backend    -> API REST (Node + Express + JWT)
/frontend   -> Aplicación Angular (SPA)
```

## Requisitos previos

- Node.js 18 o superior
- npm 9 o superior
- Angular CLI (`npm install -g @angular/cli`)

## 1. Instalación y ejecución del backend

```bash
cd backend
npm install
npm start
```

El servidor queda escuchando en `http://localhost:3000`. Endpoints principales:

| Método | Ruta                  | Descripción                              | Acceso           |
|--------|-----------------------|-------------------------------------------|-------------------|
| POST   | /api/auth/login       | Login, devuelve token JWT                 | Público           |
| GET    | /api/auth/perfil      | Perfil del usuario autenticado            | Autenticado       |
| GET    | /api/usuarios         | Listar usuarios                           | Autenticado       |
| POST   | /api/usuarios         | Crear usuario                             | Admin             |
| PUT    | /api/usuarios/:id     | Actualizar usuario                        | Admin             |
| DELETE | /api/usuarios/:id     | Eliminar usuario                          | Admin             |
| GET    | /api/cursos           | Listar cursos                             | Autenticado       |
| POST   | /api/cursos           | Crear curso                               | Admin, Profesor   |
| PUT    | /api/cursos/:id       | Actualizar curso                          | Admin, Profesor   |
| DELETE | /api/cursos/:id       | Eliminar curso                            | Admin             |

### Usuarios de prueba

| Email                       | Password | Rol         |
|------------------------------|----------|-------------|
| admin@zegel.edu.pe           | 123456   | admin       |
| profesor@zegel.edu.pe        | 123456   | profesor    |
| estudiante@zegel.edu.pe      | 123456   | estudiante  |

## 2. Instalación y ejecución del frontend

En otra terminal:

```bash
cd frontend
npm install
npm start
```

La aplicación queda disponible en `http://localhost:4200`. Por defecto apunta a
`http://localhost:3000/api` (ver `src/environments/environment.ts`), por lo que
el backend debe estar corriendo previamente.

## 3. Flujo de uso

1. Ingresar con cualquiera de los usuarios de prueba en `/login`.
2. Según el rol, el sistema redirige automáticamente al panel correspondiente
   (`/dashboard/admin`, `/dashboard/profesor` o `/dashboard/estudiante`).
3. El menú lateral solo muestra las opciones permitidas para el rol activo
   (usuarios solo visible para admin).
4. Desde "Usuarios" y "Cursos" se puede crear, editar y eliminar registros
   (según el rol), consumiendo la API REST con HttpClient.
5. Al cerrar sesión o si el token expira, la aplicación redirige automáticamente
   al login.

## 4. Rutas y Guards implementados

- **AuthGuard**: protege todo lo que cuelga del layout principal (`/dashboard`,
  `/usuarios`, `/cursos`). Si no hay token válido, redirige a `/login` guardando
  la URL solicitada en `redirectTo`.
- **RoleGuard**: protege rutas según el rol (`data: { roles: [...] }`). Si el
  usuario autenticado no tiene el rol requerido, redirige a `/acceso-denegado`.
- **LoginGuard**: protege la ruta `/login`. Si el usuario ya tiene una sesión
  activa (token válido) e intenta volver a entrar al login, lo redirige
  automáticamente a `/dashboard` en lugar de mostrarle el formulario.
- **Lazy loading**: `AuthModule`, `DashboardModule`, `UsuariosModule` y
  `CursosModule` se cargan de forma perezosa con `loadChildren`.
- **Rutas anidadas**: `UsuariosModule` y `CursosModule` usan `RouterModule.forChild`
  con rutas hijas (`nuevo`, `editar/:id`).
- **Ruta comodín**: `**` muestra una página 404 (`PageNotFoundComponent`).

## 5. Autenticación JWT

- `AuthService` hace `POST /auth/login`, guarda el `token` y los datos del
  usuario en `localStorage`, y expone el estado de sesión como Observable.
- `JwtInterceptor` adjunta automáticamente el header
  `Authorization: Bearer <token>` a cada petición HTTP saliente.
- `ErrorInterceptor` centraliza el manejo de errores: si la API responde 401
  (token expirado o inválido), cierra la sesión y redirige al login; si
  responde 403, redirige a la página de acceso denegado.
- `AuthService.estaTokenExpirado()` decodifica el payload del JWT en el
  cliente para verificar la expiración antes de cada navegación protegida.

## 6. Buenas prácticas aplicadas

- Arquitectura modular: `core` (guards, interceptors, services, models),
  `shared` (pipe, directiva y componentes reutilizables), `layout` y `features`
  (dashboard, usuarios, cursos), cada uno con su propio módulo.
- Pipe personalizado `rolLegible` para mostrar el rol de forma legible.
- Directiva estructural personalizada `*appPermiso` para mostrar/ocultar
  elementos de la UI según el rol del usuario autenticado.
- Formularios reactivos (`ReactiveFormsModule`) con validaciones en login,
  usuarios y cursos.
- Servicios Angular separados por entidad (`AuthService`, `UsuarioService`,
  `CursoService`), cada uno responsable de su propia lógica HTTP.

## 7. Resultados de pruebas funcionales (resumen para el PDF de entrega)

Pruebas manuales recomendadas a documentar con capturas de pantalla:

1. Login exitoso con cada uno de los 3 roles → redirección al panel correcto.
2. Login con credenciales incorrectas → mensaje de error visible.
3. Intento de acceder a `/usuarios` estando logueado como estudiante →
   redirección a `/acceso-denegado`.
4. Intento de acceder a `/dashboard` sin sesión iniciada → redirección a
   `/login`.
5. Crear, editar y eliminar un usuario (rol admin).
6. Crear, editar y eliminar un curso (rol admin/profesor).
7. Cierre de sesión → limpieza de token y redirección a `/login`.
8. Acceso a una ruta inexistente (ej. `/xyz`) → página 404.
