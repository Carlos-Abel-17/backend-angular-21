import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class DashboardService {
  private getDataPath(filename: string): string {
    // process.cwd() siempre apunta a la raíz del proyecto
    // tanto en desarrollo como en producción
    return path.resolve(process.cwd(), 'data', filename);
  }

  private readonly dataPath = this.getDataPath('dashboard-stats.json');

  getStats() {
    try {
      console.log('Buscando archivo en:', this.dataPath);
      if (!fs.existsSync(this.dataPath)) {
        console.error(`Archivo no encontrado en: ${this.dataPath}`);
        throw new Error(`Archivo no encontrado: ${this.dataPath}`);
      }
      const data = fs.readFileSync(this.dataPath, 'utf8');
      const parsed = JSON.parse(data);
      console.log('Estadísticas cargadas correctamente');
      return parsed;
    } catch (error) {
      console.error('Error al leer las estadísticas:', error);
      throw new Error(`Error al leer las estadísticas del dashboard: ${error.message}`);
    }
  }

  getUsuariosActivos() {
    const stats = this.getStats();
    return stats.usuariosActivos;
  }

  getVentasTotales() {
    const stats = this.getStats();
    return stats.ventasTotales;
  }

  getPedidos() {
    const stats = this.getStats();
    return stats.pedidos;
  }

  getTasaConversion() {
    const stats = this.getStats();
    return stats.tasaConversion;
  }
}
