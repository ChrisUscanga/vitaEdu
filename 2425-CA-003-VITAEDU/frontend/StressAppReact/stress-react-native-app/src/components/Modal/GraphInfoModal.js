import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const GraphInfoModal = ({ visible, onClose, graphType, title, description }) => {
  // Si recibe title y description, mostrar esos directamente
  if (title && description) {
    return (
      <Modal
        animationType="fade"
        transparent={true}
        visible={visible}
        onRequestClose={onClose}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={onClose}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{title}</Text>
            <View style={styles.modalDivider} />
            <Text style={styles.description}>{description}</Text>
          </View>
        </TouchableOpacity>
      </Modal>
    );
  }

  // Sistema anterior por graphType
  const getGraphInfo = () => {
    switch (graphType) {
      case 'estres':
        return {
          title: 'Niveles de Estrés',
          description: 'Esta gráfica muestra los niveles de estrés registrados durante el día. Los valores van de 0 a 100, donde:',
          levels: [
            { title: 'Nivel Bajo (0-39)', description: 'Estado de calma y tranquilidad' },
            { title: 'Nivel Medio (40-68)', description: 'Estado de tensión moderada' },
            { title: 'Nivel Alto (69-100)', description: 'Estado de tensión elevada' }
          ]
        };
      case 'sueno':
        return {
          title: 'Calidad de Sueño',
          description: 'Muestra la calidad del sueño registrada. Los valores indican:',
          levels: [
            { title: 'Horas de sueño', description: 'Tiempo total de descanso' },
            { title: 'Calidad', description: 'Eficiencia del sueño (0-100%)' },
            { title: 'Interrupciones', description: 'Número de despertares' }
          ]
        };
      case 'ritmoCardiaco':
        return {
          title: 'Ritmo Cardíaco',
          description: 'Monitoreo del ritmo cardíaco durante el día:',
          levels: [
            { title: 'BPM Normal', description: '60-100 latidos por minuto' },
            { title: 'BPM Elevado', description: '> 100 latidos por minuto' },
            { title: 'BPM Bajo', description: '< 60 latidos por minuto' }
          ]
        };
      case 'oxigenacion':
        return {
          title: 'Niveles de Oxigenación',
          description: 'Saturación de oxígeno en sangre:',
          levels: [
            { title: 'Normal', description: '95-100% de saturación' },
            { title: 'Atención', description: '90-94% de saturación' },
            { title: 'Crítico', description: '< 90% de saturación' }
          ]
        };
      default:
        return {
          title: 'Información no disponible',
          description: '',
          levels: []
        };
    }
  };

  const info = getGraphInfo();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.modalOverlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{info.title}</Text>
          <View style={styles.modalDivider} />
          <Text style={styles.description}>{info.description}</Text>
          {info.levels.map((level, index) => (
            <View key={index} style={styles.infoItem}>
              <Text style={styles.levelTitle}>{level.title}</Text>
              <Text style={styles.levelDescription}>{level.description}</Text>
            </View>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    width: '85%',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
    color: '#1a1a1a',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginBottom: 15,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    marginBottom: 20,
    lineHeight: 20,
  },
  infoItem: {
    marginBottom: 15,
  },
  levelTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#333',
    marginBottom: 4,
  },
  levelDescription: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    lineHeight: 20,
  },
});

export default GraphInfoModal;