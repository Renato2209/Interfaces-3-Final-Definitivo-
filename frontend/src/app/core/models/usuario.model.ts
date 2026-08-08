export type Rol = 'admin' | 'profesor' | 'estudiante';

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  password?: string;
  rol: Rol;
}
