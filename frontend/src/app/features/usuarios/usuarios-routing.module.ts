import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoleGuard } from '../../core/guards/role.guard';

import { UsuariosListComponent } from './usuarios-list/usuarios-list.component';
import { UsuarioFormComponent } from './usuario-form/usuario-form.component';

// Modulo cargado de forma perezosa (lazy loading), accesible solo para rol admin
// gracias a RoleGuard configurado a nivel de rutas hijas.
const routes: Routes = [
  {
    path: '',
    canActivateChild: [RoleGuard],
    data: { roles: ['admin'] },
    children: [
      { path: '', component: UsuariosListComponent, pathMatch: 'full' },
      { path: 'nuevo', component: UsuarioFormComponent },
      { path: 'editar/:id', component: UsuarioFormComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsuariosRoutingModule {}
