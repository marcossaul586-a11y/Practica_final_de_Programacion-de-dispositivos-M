import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { formatoDinero, ResumenFinanciero } from '../tipos/finanzas';

interface Propiedades {
  resumen: ResumenFinanciero;
}

export function TarjetaResumen({ resumen }: Propiedades) {
  return (
    <View style={styles.caja}>
      <Text style={styles.bloqueTitulo}>Mes actual</Text>
      <Text style={styles.linea}>
        Ingresos: {formatoDinero(resumen.ingresosMensuales)} | Gastos fijos:{' '}
        {formatoDinero(resumen.gastosFijosMensuales)}
      </Text>
      <Text
        style={[
          styles.destacado,
          { color: resumen.restanteMensual >= 0 ? '#15803d' : '#b91c1c' },
        ]}
      >
        Te queda al mes: {formatoDinero(resumen.restanteMensual)}
      </Text>

      <View style={styles.divisor} />

      <Text style={styles.bloqueTitulo}>Proyección anual (12 meses)</Text>
      <Text style={styles.linea}>
        Ingresos anuales: {formatoDinero(resumen.ingresosAnuales)}
      </Text>
      <Text style={styles.linea}>
        Gastos fijos anuales: {formatoDinero(resumen.gastosAnuales)}
      </Text>
      <Text
        style={[
          styles.destacado,
          { color: resumen.restanteAnual >= 0 ? '#15803d' : '#b91c1c' },
        ]}
      >
        Restante al año: {formatoDinero(resumen.restanteAnual)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    gap: 6,
  },
  bloqueTitulo: { fontSize: 16, fontWeight: '700', color: '#111827' },
  linea: { fontSize: 14, color: '#374151' },
  destacado: { fontSize: 16, fontWeight: '700', marginTop: 2 },
  divisor: { height: 1, backgroundColor: '#e5e7eb', marginVertical: 8 },
});