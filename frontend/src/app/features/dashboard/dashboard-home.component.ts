import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

/**
 * Componente "puente": al entrar a /dashboard, redirige automaticamente al
 * sub-dashboard correspondiente segun el rol del usuario autenticado, logrando
 * la carga dinamica de componentes por tipo de usuario (admin, profesor, estudiante).
 */
@Component({
  selector: 'app-dashboard-home',
  template: `<p>Cargando panel...</p>`
})
export class DashboardHomeComponent implements OnInit {

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    const rol = this.authService.getRol();

    switch (rol) {
      case 'admin':
        this.router.navigate(['/dashboard/admin']);
        break;
      case 'profesor':
        this.router.navigate(['/dashboard/profesor']);
        break;
      case 'estudiante':
        this.router.navigate(['/dashboard/estudiante']);
        break;
      default:
        this.router.navigate(['/login']);
    }
  }
}
