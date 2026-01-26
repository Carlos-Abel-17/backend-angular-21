import { Controller, Get, Param } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

@Controller('roles')
export class RolesController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  getAllRoles() {
    return this.usuariosService.getAllRoles();
  }

  @Get(':id')
  getRolById(@Param('id') id: string) {
    return this.usuariosService.getRolById(id);
  }

  @Get(':id/permisos')
  getPermisosByRol(@Param('id') id: string) {
    return this.usuariosService.getPermisosByRol(id);
  }

  @Get('permisos/disponibles')
  getPermisosDisponibles() {
    return this.usuariosService.getPermisosDisponibles();
  }
}
