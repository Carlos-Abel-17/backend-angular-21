import { Module } from '@nestjs/common';
import { UsuariosController } from './usuarios.controller';
import { RolesController } from './roles.controller';
import { UsuariosService } from './usuarios.service';

@Module({
  controllers: [UsuariosController, RolesController],
  providers: [UsuariosService],
  exports: [UsuariosService],
})
export class UsuariosModule {}
