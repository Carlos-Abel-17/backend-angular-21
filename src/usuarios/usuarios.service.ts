import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class UsuariosService {
  private getDataPath(filename: string): string {
    // process.cwd() siempre apunta a la raíz del proyecto
    // tanto en desarrollo como en producción
    return path.resolve(process.cwd(), 'data', filename);
  }

  private readonly usuariosPath = this.getDataPath('usuarios.json');
  private readonly rolesPath = this.getDataPath('roles.json');

  getAllUsuarios() {
    try {
      if (!fs.existsSync(this.usuariosPath)) {
        throw new Error(`Archivo no encontrado: ${this.usuariosPath}`);
      }
      const data = fs.readFileSync(this.usuariosPath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error al leer los usuarios:', error);
      throw new Error(`Error al leer los usuarios: ${error.message}`);
    }
  }

  getUsuarioById(id: number) {
    const usuarios = this.getAllUsuarios();
    return usuarios.find((usuario: any) => usuario.id === id);
  }

  getUsuariosByRol(rol: string) {
    const usuarios = this.getAllUsuarios();
    return usuarios.filter((usuario: any) => usuario.rol === rol);
  }

  getUsuariosActivos() {
    const usuarios = this.getAllUsuarios();
    return usuarios.filter((usuario: any) => usuario.activo === true);
  }

  getAllRoles() {
    try {
      if (!fs.existsSync(this.rolesPath)) {
        throw new Error(`Archivo no encontrado: ${this.rolesPath}`);
      }
      const data = fs.readFileSync(this.rolesPath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error al leer los roles:', error);
      throw new Error(`Error al leer los roles: ${error.message}`);
    }
  }

  getRolById(rolId: string) {
    const rolesData = this.getAllRoles();
    return rolesData.roles.find((rol: any) => rol.id === rolId);
  }

  getPermisosDisponibles() {
    const rolesData = this.getAllRoles();
    return rolesData.permisosDisponibles;
  }

  getPermisosByRol(rolId: string) {
    const rol = this.getRolById(rolId);
    return rol ? rol.permisos : [];
  }

  getUsuarioPermisos(usuarioId: number) {
    const usuario = this.getUsuarioById(usuarioId);
    return usuario ? usuario.permisos : [];
  }

  verificarPermiso(usuarioId: number, permiso: string): boolean {
    const permisos = this.getUsuarioPermisos(usuarioId);
    return permisos.includes(permiso);
  }
}
