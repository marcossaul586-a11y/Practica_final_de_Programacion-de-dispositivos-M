import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatoDinero, Movimiento } from '../tipos/finanzas';

interface Propiedades {
  elemento: Movimiento;
  alEditar: (elemento: Movimiento) => void;
  alBorrar: (elemento: Movimiento) => void;
}

export function ElementoMovimiento({ elemento, alEditar, alBorrar }: Propiedades) {
  const esIngreso = elemento.tipo === 'ingreso';

  return (
    <View style={styles.tarjeta}>
      <Pressable style={styles.izquierda} onPress={() => alEditar(elemento)}>
        <Text style={styles.titulo}>{elemento.titulo}</Text>
        <Text style={styles.subtitulo}>
          {esIngreso ? 'Ingreso mensual' : 'Gasto fijo mensual'}
        </Text>
      </Pressable>

      <View style={styles.derecha}>
        <Text
          style={[
            styles.monto,
            { color: esIngreso ? '#15803d' : '#b91c1c' },
          ]}
        >
          {esIngreso ? '+' : '-'}
          {formatoDinero(elemento.monto)}
        </Text>
        <Pressable style={styles.btnBorrar} onPress={() => alBorrar(elemento)}>
          <Text style={styles.textoBorrar}>Borrar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  izquierda: { flex: 1, marginRight: 10 },
  titulo: { fontSize: 15, fontWeight: '600', color: '#111827' },
  subtitulo: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  derecha: { alignItems: 'flex-end', gap: 6 },
  monto: { fontSize: 15, fontWeight: '700' },
  btnBorrar: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  textoBorrar: { color: '#b91c1c', fontSize: 12, fontWeight: '600' },
});