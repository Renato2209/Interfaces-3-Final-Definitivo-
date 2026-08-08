import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { RolPipe } from './pipes/rol.pipe';
import { PermisoDirective } from './directives/permiso.directive';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { AccesoDenegadoComponent } from './components/acceso-denegado/acceso-denegado.component';

@NgModule({
  declarations: [
    RolPipe,
    PermisoDirective,
    NavbarComponent,
    SidebarComponent,
    PageNotFoundComponent,
    AccesoDenegadoComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule
  ],
  exports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    RolPipe,
    PermisoDirective,
    NavbarComponent,
    SidebarComponent,
    PageNotFoundComponent,
    AccesoDenegadoComponent
  ]
})
export class SharedModule {}
