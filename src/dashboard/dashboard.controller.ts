import { Controller, Get, HttpException, HttpStatus } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  getStats() {
    try {
      return this.dashboardService.getStats();
    } catch (error) {
      throw new HttpException(
        {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          error: error.message || 'Error al obtener las estadísticas',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('usuarios-activos')
  getUsuariosActivos() {
    return this.dashboardService.getUsuariosActivos();
  }

  @Get('ventas-totales')
  getVentasTotales() {
    return this.dashboardService.getVentasTotales();
  }

  @Get('pedidos')
  getPedidos() {
    return this.dashboardService.getPedidos();
  }

  @Get('tasa-conversion')
  getTasaConversion() {
    return this.dashboardService.getTasaConversion();
  }
}
