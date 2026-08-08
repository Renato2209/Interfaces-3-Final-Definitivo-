import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, UsuarioAutenticado } from '../models/auth.model';
import { Rol } from '../models/usuario.model';

const TOKEN_KEY = 'di3_token';
const USUARIO_KEY = 'di3_usuario';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Observable con el usuario actualmente logueado. Los componentes (navbar, sidebar,
  // dashboards, directiva de permisos) se suscriben a este stream para reaccionar
  // a cambios de sesion sin necesidad de recargar la pagina.
  private usuarioActualSubject = new BehaviorSubject<UsuarioAutenticado | null>(this.obtenerUsuarioGuardado());
  usuarioActual$: Observable<UsuarioAutenticado | null> = this.usuarioActualSubject.asObservable();

  private readonly apiUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {}

  login(credenciales: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credenciales).pipe(
      tap(respuesta => this.guardarSesion(respuesta))
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USUARIO_KEY);
    this.usuarioActualSubject.next(null);
  }

  private guardarSesion(respuesta: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, respuesta.token);
    localStorage.setItem(USUARIO_KEY, JSON.stringify(respuesta.usuario));
    this.usuarioActualSubject.next(respuesta.usuario);
  }

  private obtenerUsuarioGuardado(): UsuarioAutenticado | null {
    const data = localStorage.getItem(USUARIO_KEY);
    return data ? JSON.parse(data) : null;
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  getUsuarioActual(): UsuarioAutenticado | null {
    return this.usuarioActualSubject.value;
  }

  getRol(): Rol | null {
    return this.usuarioActualSubject.value?.rol ?? null;
  }

  /** Decodifica el payload del JWT (base64) sin verificar la firma, solo para leer datos/expiracion en el cliente. */
  private decodificarToken(token: string): { exp: number; [key: string]: any } | null {
    try {
      const payload = token.split('.')[1];
      const decodificado = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(decodificado);
    } catch {
      return null;
    }
  }

  estaTokenExpirado(): boolean {
    const token = this.getToken();
    if (!token) return true;
    const payload = this.decodificarToken(token);
    if (!payload?.exp) return true;
    const ahoraEnSegundos = Math.floor(Date.now() / 1000);
    return payload.exp < ahoraEnSegundos;
  }

  isAuthenticated(): boolean {
    return !!this.getToken() && !this.estaTokenExpirado();
  }

  tieneRol(...roles: Rol[]): boolean {
    const rolActual = this.getRol();
    return !!rolActual && roles.includes(rolActual);
  }
}
