import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UsuarioService } from '../../../core/services/usuario.service';

@Component({
  selector: 'app-usuario-form',
  templateUrl: './usuario-form.component.html',
  styleUrls: ['./usuario-form.component.scss']
})
export class UsuarioFormComponent implements OnInit {

  formulario: FormGroup;
  modoEdicion = false;
  usuarioId?: number;
  cargando = false;
  mensajeError = '';

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(6)]],
      rol: ['estudiante', Validators.required]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.modoEdicion = true;
      this.usuarioId = Number(idParam);
      this.formulario.get('password')?.clearValidators();
      this.cargarUsuario(this.usuarioId);
    } else {
      this.formulario.get('password')?.addValidators(Validators.required);
    }
  }

  cargarUsuario(id: number): void {
    this.usuarioService.obtenerUsuario(id).subscribe({
      next: (usuario) => {
        this.formulario.patchValue({
          nombre: usuario.nombre,
          email: usuario.email,
          rol: usuario.rol
        });
      },
      error: (err) => this.mensajeError = err.message
    });
  }

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.cargando = true;
    const datos = { ...this.formulario.value };
    if (!datos.password) delete datos.password;

    const peticion = this.modoEdicion && this.usuarioId
      ? this.usuarioService.actualizarUsuario(this.usuarioId, datos)
      : this.usuarioService.crearUsuario(datos);

    peticion.subscribe({
      next: () => this.router.navigate(['/usuarios']),
      error: (err) => {
        this.mensajeError = err.message;
        this.cargando = false;
      }
    });
  }
}
