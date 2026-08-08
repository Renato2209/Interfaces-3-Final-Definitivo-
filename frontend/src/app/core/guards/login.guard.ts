import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * LoginGuard: evita que un usuario que YA tiene una sesion activa (token valido)
 * pueda volver a acceder a la pantalla de "/login". Si detecta sesion activa,
 * lo redirige automaticamente a su dashboard segun su rol.
 */
@Injectable({
  providedIn: 'root'
})
export class LoginGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean | UrlTree {
    if (this.authService.isAuthenticated()) {
      return this.router.createUrlTree(['/dashboard']);
    }
    return true;
  }
}
