import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  formulario: FormGroup;
  cargando = false;
  mensajeError = '';
  sesionExpirada = false;
  private urlRedireccion = '/dashboard';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.formulario = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.sesionExpirada = params['sesionExpirada'] === 'true';
      if (params['redirectTo']) {
        this.urlRedireccion = params['redirectTo'];
      }
    });
  }

  get email() { return this.formulario.get('email'); }
  get password() { return this.formulario.get('password'); }

  enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.cargando = true;
    this.mensajeError = '';

    this.authService.login(this.formulario.value)
      .pipe(finalize(() => (this.cargando = false)))
      .subscribe({
        next: () => this.router.navigateByUrl(this.urlRedireccion),
        error: (err) => {
          this.mensajeError = err.message || 'No se pudo iniciar sesion.';
        }
      });
  }
}
