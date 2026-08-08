import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { CursosRoutingModule } from './cursos-routing.module';

import { CursosListComponent } from './cursos-list/cursos-list.component';
import { CursoFormComponent } from './curso-form/curso-form.component';

@NgModule({
  declarations: [CursosListComponent, CursoFormComponent],
  imports: [SharedModule, CursosRoutingModule]
})
export class CursosModule {}
