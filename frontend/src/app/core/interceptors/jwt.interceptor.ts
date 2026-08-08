import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * JwtInterceptor: inserta automaticamente el token JWT en el header Authorization
 * de cada peticion saliente hacia la API, sin necesidad de hacerlo manualmente
 * en cada servicio (UsuarioService, CursoService, etc.).
 */
@Injectable()
export class JwtInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const token = this.authService.getToken();

    // No adjuntamos token a la peticion de login
    const esLogin = req.url.includes('/auth/login');

    if (token && !esLogin) {
      const clonada = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
      return next.handle(clonada);
    }

    return next.handle(req);
  }
}
