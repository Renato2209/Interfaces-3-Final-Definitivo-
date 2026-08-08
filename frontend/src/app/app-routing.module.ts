import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { LoginGuard } from './core/guards/login.guard';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { AccesoDenegadoComponent } from './shared/components/acceso-denegado/acceso-denegado.component';

// Rutas raiz de la aplicacion.
// - "login" es publica, pero protegida por LoginGuard: si el usuario ya tiene
//   sesion activa, lo redirige directo a /dashboard en lugar de mostrar el login.
// - Todo lo que cuelga de DashboardLayoutComponent es privado (AuthGuard) y se
//   carga con lazy loading (loadChildren) modulo por modulo.
// - "**" captura cualquier ruta inexistente.
const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    canActivate: [LoginGuard],
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },

  {
    path: '',
    component: DashboardLayoutComponent,
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/dashboard.module').then(m => m.DashboardModule)
      },
      {
        path: 'usuarios',
        loadChildren: () => import('./features/usuarios/usuarios.module').then(m => m.UsuariosModule)
      },
      {
        path: 'cursos',
        loadChildren: () => import('./features/cursos/cursos.module').then(m => m.CursosModule)
      },
      { path: 'acceso-denegado', component: AccesoDenegadoComponent }
    ]
  },

  { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
