import * as SQLite from 'expo-sqlite';
import { Movimiento, TipoMovimiento } from '../tipos/finanzas';

const bd = SQLite.openDatabaseSync('practica_final_finanzas.db');

export async function inicializarBD(): Promise<void> {
  await bd.execAsync(`
    CREATE TABLE IF NOT EXISTS movimientos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      monto REAL NOT NULL,
      tipo TEXT NOT NULL
    );
  `);
}

export async function obtenerMovimientosBD(): Promise<Movimiento[]> {
  return await bd.getAllAsync<Movimiento>(
    'SELECT id, titulo, monto, tipo FROM movimientos ORDER BY id DESC'
  );
}

export async function insertarMovimientoBD(
  titulo: string,
  monto: number,
  tipo: TipoMovimiento
): Promise<void> {
  await bd.runAsync(
    'INSERT INTO movimientos (titulo, monto, tipo) VALUES (?, ?, ?)',
    [titulo, monto, tipo]
  );
}

export async function actualizarMovimientoBD(
  id: number,
  titulo: string,
  monto: number,
  tipo: TipoMovimiento
): Promise<void> {
  await bd.runAsync(
    'UPDATE movimientos SET titulo = ?, monto = ?, tipo = ? WHERE id = ?',
    [titulo, monto, tipo, id]
  );
}

export async function eliminarMovimientoBD(id: number): Promise<void> {
  await bd.runAsync('DELETE FROM movimientos WHERE id = ?', [id]);
}