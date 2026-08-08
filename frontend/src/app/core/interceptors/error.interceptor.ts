import { Injectable } from '@angular/core';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * ErrorInterceptor: centraliza el manejo de errores HTTP de toda la aplicacion.
 * - 401: la sesion expiro o el token es invalido -> se cierra sesion y se redirige al login.
 * - 403: el usuario no tiene permisos para la accion solicitada.
 * - Resto de errores: se registran y se propagan para que el componente los muestre.
 */
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService, private router: Router) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          this.authService.logout();
          this.router.navigate(['/login'], { queryParams: { sesionExpirada: true } });
        }

        if (error.status === 403) {
          this.router.navigate(['/acceso-denegado']);
        }

        const mensaje = error.error?.mensaje || error.message || 'Ocurrio un error inesperado.';
        console.error('Error HTTP interceptado:', mensaje);

        return throwError(() => new Error(mensaje));
      })
    );
  }
}
