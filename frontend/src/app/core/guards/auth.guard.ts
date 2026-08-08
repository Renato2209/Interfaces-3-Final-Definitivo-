import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * AuthGuard: protege el acceso a rutas privadas.
 * Verifica que exista un token JWT valido (no expirado). Si no es asi, redirige al login
 * y guarda la url solicitada para retomarla despues de iniciar sesion.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanActivateChild {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    return this.validarAcceso(state);
  }

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    return this.validarAcceso(state);
  }

  private validarAcceso(state: RouterStateSnapshot): boolean | UrlTree {
    if (this.authService.isAuthenticated()) {
      return true;
    }

    // Si el token existia pero expiro, limpiamos la sesion
    if (this.authService.getToken()) {
      this.authService.logout();
    }

    return this.router.createUrlTree(['/login'], {
      queryParams: { redirectTo: state.url }
    });
  }
}
