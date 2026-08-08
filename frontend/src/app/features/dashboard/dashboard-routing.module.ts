import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoleGuard } from '../../core/guards/role.guard';

import { DashboardHomeComponent } from './dashboard-home.component';
import { DashboardAdminComponent } from './dashboard-admin/dashboard-admin.component';
import { DashboardProfesorComponent } from './dashboard-profesor/dashboard-profesor.component';
import { DashboardEstudianteComponent } from './dashboard-estudiante/dashboard-estudiante.component';

// Rutas hijas del modulo Dashboard (cargado de forma perezosa - lazy loading).
// La carga del componente correcto depende del rol, controlado por RoleGuard + data.roles
const routes: Routes = [
  { path: '', component: DashboardHomeComponent, pathMatch: 'full' },
  { path: 'admin', component: DashboardAdminComponent, canActivate: [RoleGuard], data: { roles: ['admin'] } },
  { path: 'profesor', component: DashboardProfesorComponent, canActivate: [RoleGuard], data: { roles: ['profesor'] } },
  { path: 'estudiante', component: DashboardEstudianteComponent, canActivate: [RoleGuard], data: { roles: ['estudiante'] } }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}
