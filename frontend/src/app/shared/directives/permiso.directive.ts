import { Directive, Input, OnDestroy, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { Rol } from '../../core/models/usuario.model';

/**
 * Directiva estructural personalizada que muestra u oculta un elemento del DOM
 * segun el rol del usuario autenticado, sin necesidad de repetir *ngIf en cada
 * componente (navbar, sidebar, tablas de usuarios/cursos, etc.).
 *
 * Uso: <button *appPermiso="['admin']">Eliminar</button>
 */
@Directive({
  selector: '[appPermiso]'
})
export class PermisoDirective implements OnInit, OnDestroy {

  private rolesPermitidos: Rol[] = [];
  private suscripcion?: Subscription;

  @Input() set appPermiso(roles: Rol[]) {
    this.rolesPermitidos = roles;
  }

  constructor(
    private templateRef: TemplateRef<unknown>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.actualizarVista();
    this.suscripcion = this.authService.usuarioActual$.subscribe(() => this.actualizarVista());
  }

  private actualizarVista(): void {
    this.viewContainer.clear();
    if (this.rolesPermitidos.length === 0 || this.authService.tieneRol(...this.rolesPermitidos)) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
  }
}
