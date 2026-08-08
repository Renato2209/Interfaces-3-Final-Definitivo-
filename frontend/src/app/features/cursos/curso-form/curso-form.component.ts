import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CursoService } from '../../../core/services/curso.service';

@Component({
  selector: 'app-curso-form',
  templateUrl: './curso-form.component.html',
  styleUrls: ['./curso-form.component.scss']
})
export class CursoFormComponent implements OnInit {

  formulario: FormGroup;
  modoEdicion = false;
  cursoId?: number;
  cargando = false;
  mensajeError = '';

  constructor(
    private fb: FormBuilder,
    private cursoService: CursoService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      creditos: [3, [Validators.required, Validators.min(1), Validators.max(10)]],
      profesor: ['', Validators.required],
      ciclo: ['', Validators.required],
      imagen: [''],
      descripcion: ['']
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.modoEdicion = true;
      this.cursoId = Number(idParam);
      this.cursoService.obtenerCurso(this.cursoId).subscribe({
        next: (curso) => this.formulario.patchValue(curso),
        error: (err) => this.mensajeError = err.message
      });
    }
  }

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.cargando = true;
    const peticion = this.modoEdicion && this.cursoId
      ? this.cursoService.actualizarCurso(this.cursoId, this.formulario.value)
      : this.cursoService.crearCurso(this.formulario.value);

    peticion.subscribe({
      next: () => this.router.navigate(['/cursos']),
      error: (err) => {
        this.mensajeError = err.message;
        this.cargando = false;
      }
    });
  }
}
