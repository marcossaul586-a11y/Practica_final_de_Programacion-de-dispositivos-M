import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { calcularResumen, Movimiento, TipoMovimiento } from './src/tipos/finanzas';
import { usarAlmacenFinanzas } from './src/almacen/almacenFinanzas';
import { TarjetaResumen } from './src/componentes/TarjetaResumen';
import { ElementoMovimiento } from './src/componentes/ElementoMovimiento';
import { FormularioMovimiento } from './src/componentes/FormularioMovimiento';
import { ModalEditarMovimiento } from './src/componentes/ModalEditarMovimiento';

export default function App() {
  const { movimientos, cargando, error, cargar, agregar, actualizar, eliminar } =
    usarAlmacenFinanzas();

  const [pestana, setPestana] = useState<'resumen' | 'agregar'>('resumen');
  const [editando, setEditando] = useState<Movimiento | null>(null);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const resumen = calcularResumen(movimientos);

  const manejarAgregar = async (titulo: string, monto: number, tipo: TipoMovimiento) => {
    await agregar(titulo, monto, tipo);
    setPestana('resumen');
  };

  const manejarBorrar = (elemento: Movimiento) => {
    Alert.alert('Eliminar', `¿Borrar "${elemento.titulo}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Borrar', style: 'destructive', onPress: () => eliminar(elemento.id) },
    ]);
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <StatusBar style="dark" />

      <View style={styles.encabezado}>
        <Text style={styles.encabezadoTitulo}>
          FinBalance
        </Text>
      </View>

      {cargando && movimientos.length === 0 && (
        <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 16 }} />
      )}
      {error && <Text style={styles.error}>{error}</Text>}

      {pestana === 'resumen' ? (
        <View style={styles.contenido}>
          <TarjetaResumen resumen={resumen} />
          <Text style={styles.subtituloLista}>Movimientos (toca uno para editar)</Text>
          <FlatList
            data={movimientos}
            keyExtractor={(elemento) => String(elemento.id)}
            renderItem={({ item }) => (
              <ElementoMovimiento
                elemento={item}
                alEditar={(mov) => setEditando(mov)}
                alBorrar={manejarBorrar}
              />
            )}
            ListEmptyComponent={
              <Text style={styles.vacio}>
                Aún no hay registros. Ve a "Agregar" para crear uno.
              </Text>
            }
            contentContainerStyle={{ paddingBottom: 20, gap: 10 }}
          />
        </View>
      ) : (
        <FormularioMovimiento cargando={cargando} alGuardar={manejarAgregar} />
      )}

      <ModalEditarMovimiento
        movimiento={editando}
        alCerrar={() => setEditando(null)}
        alGuardar={actualizar}
      />

      <View style={styles.barraPestanas}>
        <Pressable style={styles.pestana} onPress={() => setPestana('resumen')}>
          <Text style={[styles.textoPestana, pestana === 'resumen' && styles.pestanaActiva]}>
            Resumen
          </Text>
        </Pressable>
        <Pressable style={styles.pestana} onPress={() => setPestana('agregar')}>
          <Text style={[styles.textoPestana, pestana === 'agregar' && styles.pestanaActiva]}>
            Agregar
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#f3f4f6' },
  encabezado: {
    backgroundColor: '#ffffff',
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  encabezadoTitulo: { fontSize: 18, fontWeight: '700', color: '#111827' },
  contenido: { flex: 1, paddingHorizontal: 16 },
  error: { color: '#b91c1c', paddingHorizontal: 16, marginTop: 8, fontWeight: '600' },
  subtituloLista: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginTop: 14,
    marginBottom: 8,
  },
  vacio: { textAlign: 'center', color: '#6b7280', marginTop: 24 },
  barraPestanas: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  pestana: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  textoPestana: { fontSize: 15, fontWeight: '600', color: '#6b7280' },
  pestanaActiva: { color: '#2563eb', fontWeight: '700' },
});