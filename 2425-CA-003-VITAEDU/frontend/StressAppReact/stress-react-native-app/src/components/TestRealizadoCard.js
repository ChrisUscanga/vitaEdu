import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import fonts from '../constants/fonts';

// Función para obtener color de fondo según nivel
function getBackgroundColor(nivel) {
  switch ((nivel || '').toLowerCase()) {
    case 'muy bajo':
      return '#e6f7f1'; // Verde muy suave
    case 'moderado':
      return '#f7f6e6'; // Amarillo muy suave
    case 'elevado':
      return '#fbeee6'; // Naranja muy suave
    case 'muy elevado':
      return '#fbe6e6'; // Rojo muy suave
    default:
      return '#f4f4f4'; // Gris claro
  }
}

// Función para obtener color de texto según nivel
function getTextColor(nivel) {
  switch ((nivel || '').toLowerCase()) {
    case 'muy bajo':
      return '#1abc9c';
    case 'moderado':
      return '#f1c40f';
    case 'elevado':
      return '#e67e22';
    case 'muy elevado':
      return '#e74c3c';
    default:
      return '#888';
  }
}

// Formatear fecha a '12 Mar 2024'
function formatFecha(fecha) {
  if (!fecha) return '';
  const date = new Date(fecha);
  if (isNaN(date)) return '';
  const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return `${date.getDate()} ${meses[date.getMonth()]} ${date.getFullYear()}`;
}

const TestRealizadoCard = ({ nombre, resultado, fecha, test }) => {
  // Normalizar nivel
  const nivel = (resultado && resultado.nivel) ? resultado.nivel : resultado;
  const bgColor = getBackgroundColor(nivel);
  const textColor = getTextColor(nivel);
  // Obtener el nombre real del test
  const nombreTest = (test && (test.testNombre || test.titulo || test.nombre)) || nombre || 'Test';
  return (
    <View style={[styles.card, { backgroundColor: bgColor }]}> 
      <View style={styles.headerRow}>
        <Text style={styles.testName}>{nombreTest}</Text>
        <View style={styles.completedPill}>
          <Ionicons name="checkmark-circle" size={16} color="#27ae60" style={{ marginRight: 4 }} />
          <Text style={styles.completedText}>Completado</Text>
        </View>
      </View>
      <View style={styles.resultRow}>
        <Text style={[styles.resultText, { color: textColor }]}>Resultado: {nivel}</Text>
        {fecha && (
          <View style={styles.dateContainer}>
            <Ionicons name="calendar-outline" size={14} color="#888" style={{ marginRight: 2 }} />
            <Text style={styles.dateText}>{formatFecha(fecha)}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
    width: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  testName: {
    fontFamily: 'Poppins-Bold',
    fontSize: 17,
    color: '#222',
    flex: 1,
    marginRight: 10,
  },
  completedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(39, 174, 96, 0.12)',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  completedText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#27ae60',
    fontSize: 13,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 15,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },
  dateText: {
    fontFamily: 'Poppins-Regular',
    color: '#888',
    fontSize: 13,
    marginLeft: 2,
  },
});

export default TestRealizadoCard; 