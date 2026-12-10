import { create } from 'zustand';
import { Movimiento, TipoMovimiento } from '../tipos/finanzas';
import {
  actualizarMovimientoBD,
  eliminarMovimientoBD,
  inicializarBD,
  insertarMovimientoBD,
  obtenerMovimientosBD,
} from '../base_datos/baseDatos';

interface AlmacenFinanzas {
  movimientos: Movimiento[];
  cargando: boolean;
  error: string | null;
  cargar: () => Promise<void>;
  agregar: (titulo: string, monto: number, tipo: TipoMovimiento) => Promise<void>;
  actualizar: (id: number, titulo: string, monto: number, tipo: TipoMovimiento) => Promise<void>;
  eliminar: (id: number) => Promise<void>;
}

export const usarAlmacenFinanzas = create<AlmacenFinanzas>((set, get) => ({
  movimientos: [],
  cargando: false,
  error: null,

  cargar: async () => {
    set({ cargando: true, error: null });
    try {
      await inicializarBD();
      const filas = await obtenerMovimientosBD();
      set({ movimientos: filas, cargando: false });
    } catch {
      set({ error: 'Error al cargar los datos.', cargando: false });
    }
  },

  agregar: async (titulo, monto, tipo) => {
    set({ cargando: true, error: null });
    try {
      await inicializarBD();
      await insertarMovimientoBD(titulo, monto, tipo);
      await get().cargar();
    } catch {
      set({ error: 'Error al guardar el movimiento.', cargando: false });
    }
  },

  actualizar: async (id, titulo, monto, tipo) => {
    set({ cargando: true, error: null });
    try {
      await inicializarBD();
      await actualizarMovimientoBD(id, titulo, monto, tipo);
      await get().cargar();
    } catch {
      set({ error: 'Error al actualizar el movimiento.', cargando: false });
    }
  },

  eliminar: async (id) => {
    set({ cargando: true, error: null });
    try {
      await inicializarBD();
      await eliminarMovimientoBD(id);
      await get().cargar();
    } catch {
      set({ error: 'Error al eliminar el movimiento.', cargando: false });
    }
  },
}));