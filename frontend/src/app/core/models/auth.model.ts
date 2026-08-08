import { Rol } from './usuario.model';

export interface UsuarioAutenticado {
  id: number;
  nombre: string;
  email: string;
  rol: Rol;
}

export interface AuthResponse {
  token: string;
  usuario: UsuarioAutenticado;
}

export interface LoginRequest {
  email: string;
  password: string;
}
