import React, { useEffect, useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Movimiento, TipoMovimiento } from '../tipos/finanzas';

interface Propiedades {
  movimiento: Movimiento | null;
  alCerrar: () => void;
  alGuardar: (id: number, titulo: string, monto: number, tipo: TipoMovimiento) => Promise<void>;
}

export function ModalEditarMovimiento({ movimiento, alCerrar, alGuardar }: Propiedades) {
  const [titulo, setTitulo] = useState('');
  const [montoTexto, setMontoTexto] = useState('');
  const [tipo, setTipo] = useState<TipoMovimiento>('ingreso');

  useEffect(() => {
    if (movimiento) {
      setTitulo(movimiento.titulo);
      setMontoTexto(String(movimiento.monto));
      setTipo(movimiento.tipo);
    }
  }, [movimiento]);

  const manejarConfirmar = async () => {
    if (!movimiento) return;
    const limpio = titulo.trim();
    const monto = Number(montoTexto.replace(',', '.'));

    if (!limpio || Number.isNaN(monto) || monto <= 0) {
      Alert.alert('Datos inválidos', 'Revisa el concepto y el monto.');
      return;
    }

    await alGuardar(movimiento.id, limpio, monto, tipo);
    alCerrar();
  };

  return (
    <Modal visible={Boolean(movimiento)} transparent animationType="slide">
      <View style={styles.fondo}>
        <View style={styles.caja}>
          <Text style={styles.titulo}>Editar movimiento</Text>

          <View style={styles.fila}>
            <Pressable
              style={[styles.opcion, tipo === 'ingreso' && styles.activoIngreso]}
              onPress={() => setTipo('ingreso')}
            >
              <Text style={[styles.textoOpcion, tipo === 'ingreso' && styles.textoBlanco]}>
                Ingreso
              </Text>
            </Pressable>
            <Pressable
              style={[styles.opcion, tipo === 'gasto_fijo' && styles.activoGasto]}
              onPress={() => setTipo('gasto_fijo')}
            >
              <Text style={[styles.textoOpcion, tipo === 'gasto_fijo' && styles.textoBlanco]}>
                Gasto fijo
              </Text>
            </Pressable>
          </View>

          <TextInput
            style={styles.entrada}
            value={titulo}
            onChangeText={setTitulo}
            placeholder="Concepto"
          />
          <TextInput
            style={styles.entrada}
            value={montoTexto}
            onChangeText={setMontoTexto}
            keyboardType="numeric"
            placeholder="Monto mensual"
          />

          <View style={styles.fila}>
            <Pressable
              style={[styles.opcion, { backgroundColor: '#e5e7eb' }]}
              onPress={alCerrar}
            >
              <Text style={styles.textoOpcion}>Cancelar</Text>
            </Pressable>
            <Pressable
              style={[styles.opcion, { backgroundColor: '#2563eb', borderColor: '#2563eb' }]}
              onPress={manejarConfirmar}
            >
              <Text style={styles.textoBlancoBold}>Guardar</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 16,
  },
  caja: { backgroundColor: '#ffffff', borderRadius: 12, padding: 16, gap: 10 },
  titulo: { fontSize: 16, fontWeight: '700', color: '#111827' },
  fila: { flexDirection: 'row', gap: 10 },
  opcion: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    alignItems: 'center',
  },
  activoIngreso: { backgroundColor: '#15803d', borderColor: '#15803d' },
  activoGasto: { backgroundColor: '#b91c1c', borderColor: '#b91c1c' },
  textoOpcion: { fontWeight: '600', color: '#374151' },
  textoBlanco: { color: '#ffffff' },
  textoBlancoBold: { color: '#ffffff', fontWeight: '700', fontSize: 15 },
  entrada: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
  },
});