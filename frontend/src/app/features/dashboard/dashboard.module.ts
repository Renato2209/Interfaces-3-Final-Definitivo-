import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DashboardRoutingModule } from './dashboard-routing.module';

import { DashboardHomeComponent } from './dashboard-home.component';
import { DashboardAdminComponent } from './dashboard-admin/dashboard-admin.component';
import { DashboardProfesorComponent } from './dashboard-profesor/dashboard-profesor.component';
import { DashboardEstudianteComponent } from './dashboard-estudiante/dashboard-estudiante.component';

@NgModule({
  declarations: [
    DashboardHomeComponent,
    DashboardAdminComponent,
    DashboardProfesorComponent,
    DashboardEstudianteComponent
  ],
  imports: [SharedModule, DashboardRoutingModule]
})
export class DashboardModule {}
