import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('usuarios')
@UseGuards(JwtAuthGuard)

export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  getAllUsuarios(@Query('rol') rol?: string, @Query('activo') activo?: string) {
    if (rol) {
      return this.usuariosService.getUsuariosByRol(rol);
    }
    if (activo === 'true') {
      return this.usuariosService.getUsuariosActivos();
    }
    return this.usuariosService.getAllUsuarios();
  }

  @Get(':id')
  getUsuarioById(@Param('id') id: string) {
    return this.usuariosService.getUsuarioById(+id);
  }

  @Get(':id/permisos')
  getUsuarioPermisos(@Param('id') id: string) {
    return this.usuariosService.getUsuarioPermisos(+id);
  }

  @Get('verificar/:id/:permiso')
  verificarPermiso(@Param('id') id: string, @Param('permiso') permiso: string) {
    const tienePermiso = this.usuariosService.verificarPermiso(+id, permiso);
    return { tienePermiso, usuarioId: +id, permiso };
  }
}
