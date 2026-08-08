import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../../../core/services/usuario.service';
import { Usuario } from '../../../core/models/usuario.model';

@Component({
  selector: 'app-usuarios-list',
  templateUrl: './usuarios-list.component.html',
  styleUrls: ['./usuarios-list.component.scss']
})
export class UsuariosListComponent implements OnInit {

  usuarios: Usuario[] = [];
  cargando = false;
  mensajeError = '';

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.cargando = true;
    this.usuarioService.obtenerUsuarios().subscribe({
      next: (usuarios) => {
        this.usuarios = usuarios;
        this.cargando = false;
      },
      error: (err) => {
        this.mensajeError = err.message;
        this.cargando = false;
      }
    });
  }

  eliminar(usuario: Usuario): void {
    if (!usuario.id) return;
    const confirmado = confirm(`¿Eliminar al usuario "${usuario.nombre}"?`);
    if (!confirmado) return;

    this.usuarioService.eliminarUsuario(usuario.id).subscribe({
      next: () => this.usuarios = this.usuarios.filter(u => u.id !== usuario.id),
      error: (err) => this.mensajeError = err.message
    });
  }
}
