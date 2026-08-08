import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../../../core/services/usuario.service';
import { CursoService } from '../../../core/services/curso.service';

@Component({
  selector: 'app-dashboard-admin',
  templateUrl: './dashboard-admin.component.html',
  styleUrls: ['./dashboard-admin.component.scss']
})
export class DashboardAdminComponent implements OnInit {

  totalUsuarios = 0;
  totalCursos = 0;

  constructor(private usuarioService: UsuarioService, private cursoService: CursoService) {}

  ngOnInit(): void {
    this.usuarioService.obtenerUsuarios().subscribe(u => this.totalUsuarios = u.length);
    this.cursoService.obtenerCursos().subscribe(c => this.totalCursos = c.length);
  }
}
