export type TipoMovimiento = 'ingreso' | 'gasto_fijo';

export interface Movimiento {
  id: number;
  titulo: string;
  monto: number;
  tipo: TipoMovimiento;
}

export interface ResumenFinanciero {
  ingresosMensuales: number;
  gastosFijosMensuales: number;
  restanteMensual: number;
  ingresosAnuales: number;
  gastosAnuales: number;
  restanteAnual: number;
}

export function calcularResumen(movimientos: Movimiento[]): ResumenFinanciero {
  const ingresosMensuales = movimientos
    .filter((m) => m.tipo === 'ingreso')
    .reduce((acc, m) => acc + m.monto, 0);

  const gastosFijosMensuales = movimientos
    .filter((m) => m.tipo === 'gasto_fijo')
    .reduce((acc, m) => acc + m.monto, 0);

  const restanteMensual = ingresosMensuales - gastosFijosMensuales;

  return {
    ingresosMensuales,
    gastosFijosMensuales,
    restanteMensual,
    ingresosAnuales: ingresosMensuales * 12,
    gastosAnuales: gastosFijosMensuales * 12,
    restanteAnual: restanteMensual * 12,
  };
}

export function formatoDinero(valor: number): string {
  return `$${valor.toFixed(2)}`;
}