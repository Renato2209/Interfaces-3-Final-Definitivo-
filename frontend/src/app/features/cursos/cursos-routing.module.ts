import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoleGuard } from '../../core/guards/role.guard';

import { CursosListComponent } from './cursos-list/cursos-list.component';
import { CursoFormComponent } from './curso-form/curso-form.component';

// Accesible para los 3 roles (listado); la creacion/edicion queda restringida
// en la interfaz mediante la directiva appPermiso y reforzada en el backend.
const routes: Routes = [
  {
    path: '',
    canActivateChild: [RoleGuard],
    data: { roles: ['admin', 'profesor', 'estudiante'] },
    children: [
      { path: '', component: CursosListComponent, pathMatch: 'full' },
      {
        path: 'nuevo',
        component: CursoFormComponent,
        canActivate: [RoleGuard],
        data: { roles: ['admin', 'profesor'] }
      },
      {
        path: 'editar/:id',
        component: CursoFormComponent,
        canActivate: [RoleGuard],
        data: { roles: ['admin', 'profesor'] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CursosRoutingModule {}
