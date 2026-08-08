import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Rol } from '../models/usuario.model';

/**
 * RoleGuard: controla el acceso a rutas segun el rol del usuario (admin, profesor, estudiante).
 * Los roles permitidos se configuran en la propiedad "data" de cada ruta:
 *   { path: 'usuarios', data: { roles: ['admin'] } }
 */
@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate, CanActivateChild {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    return this.validarRol(route);
  }

  canActivateChild(route: ActivatedRouteSnapshot): boolean | UrlTree {
    return this.validarRol(route);
  }

  private validarRol(route: ActivatedRouteSnapshot): boolean | UrlTree {
    const rolesPermitidos: Rol[] = route.data?.['roles'] ?? [];

    if (rolesPermitidos.length === 0 || this.authService.tieneRol(...rolesPermitidos)) {
      return true;
    }

    // Usuario autenticado pero sin el rol requerido -> redireccion automatica
    return this.router.createUrlTree(['/acceso-denegado']);
  }
}
