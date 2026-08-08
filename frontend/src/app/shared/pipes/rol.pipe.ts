import { Pipe, PipeTransform } from '@angular/core';
import { Rol } from '../../core/models/usuario.model';

/**
 * Pipe personalizado que traduce el codigo de rol (admin, profesor, estudiante)
 * a una etiqueta legible en espanol para mostrar en la interfaz.
 * Uso: {{ usuario.rol | rolLegible }}
 */
@Pipe({
  name: 'rolLegible'
})
export class RolPipe implements PipeTransform {

  private etiquetas: Record<Rol, string> = {
    admin: 'Administrador',
    profesor: 'Profesor',
    estudiante: 'Estudiante'
  };

  transform(rol: Rol | string | null | undefined): string {
    if (!rol) return 'Sin rol';
    return this.etiquetas[rol as Rol] ?? rol;
  }
}
