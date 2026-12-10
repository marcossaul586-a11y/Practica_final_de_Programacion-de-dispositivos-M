import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { TipoMovimiento } from '../tipos/finanzas';

interface Propiedades {
  cargando: boolean;
  alGuardar: (titulo: string, monto: number, tipo: TipoMovimiento) => Promise<void>;
}

export function FormularioMovimiento({ cargando, alGuardar }: Propiedades) {
  const [titulo, setTitulo] = useState('');
  const [montoTexto, setMontoTexto] = useState('');
  const [tipo, setTipo] = useState<TipoMovimiento>('ingreso');

  const manejarEnvio = async () => {
    const limpio = titulo.trim();
    const monto = Number(montoTexto.replace(',', '.'));

    if (!limpio) {
      Alert.alert('Falta el concepto', 'Escribe un nombre como Salario o Renta.');
      return;
    }
    if (Number.isNaN(monto) || monto <= 0) {
      Alert.alert('Monto inválido', 'Ingresa un número mayor que 0.');
      return;
    }

    await alGuardar(limpio, monto, tipo);
    setTitulo('');
    setMontoTexto('');
  };

  return (
    <View style={styles.formulario}>
      <Text style={styles.etiqueta}>Tipo</Text>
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

      <Text style={styles.etiqueta}>Concepto</Text>
      <TextInput
        style={styles.entrada}
        placeholder="Ej. Salario, Renta, Internet"
        value={titulo}
        onChangeText={setTitulo}
      />

      <Text style={styles.etiqueta}>Monto mensual</Text>
      <TextInput
        style={styles.entrada}
        placeholder="Ej. 1500"
        keyboardType="numeric"
        value={montoTexto}
        onChangeText={setMontoTexto}
      />

      <Pressable style={styles.btnPrimario} onPress={manejarEnvio} disabled={cargando}>
        <Text style={styles.textoBlancoBold}>
          {cargando ? 'Guardando...' : 'Guardar movimiento'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  formulario: { flex: 1, padding: 16, gap: 10 },
  etiqueta: { fontSize: 14, fontWeight: '600', color: '#1f2937', marginTop: 6 },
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
  btnPrimario: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 14,
  },
});