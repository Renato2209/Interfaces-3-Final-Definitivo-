import { Component } from '@angular/core';

/**
 * Layout general para todas las rutas protegidas: agrupa el navbar y el sidebar,
 * y expone un router-outlet para cargar dinamicamente el contenido de cada modulo
 * (dashboard, usuarios, cursos) segun la ruta activa y el rol del usuario.
 */
@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss']
})
export class DashboardLayoutComponent {}
