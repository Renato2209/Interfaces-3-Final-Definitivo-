import { Component, OnInit } from '@angular/core';
import { CursoService } from '../../../core/services/curso.service';
import { Curso } from '../../../core/models/curso.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-cursos-list',
  templateUrl: './cursos-list.component.html',
  styleUrls: ['./cursos-list.component.scss']
})
export class CursosListComponent implements OnInit {

  cursos: Curso[] = [];
  cargando = false;
  mensajeError = '';

  constructor(private cursoService: CursoService, public authService: AuthService) {}

  ngOnInit(): void {
    this.cargarCursos();
  }

  cargarCursos(): void {
    this.cargando = true;
    this.cursoService.obtenerCursos().subscribe({
      next: (cursos) => {
        this.cursos = cursos;
        this.cargando = false;
      },
      error: (err) => {
        this.mensajeError = err.message;
        this.cargando = false;
      }
    });
  }

  eliminar(curso: Curso): void {
    if (!curso.id) return;
    const confirmado = confirm(`¿Eliminar el curso "${curso.nombre}"?`);
    if (!confirmado) return;

    this.cursoService.eliminarCurso(curso.id).subscribe({
      next: () => this.cursos = this.cursos.filter(c => c.id !== curso.id),
      error: (err) => this.mensajeError = err.message
    });
  }
}
