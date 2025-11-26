import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
// import { sleepService } from '../../api/sleepService'; // Comentado temporalmente
import { tokenManager } from '../../utils/tokenManager';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width * 0.9 - 40) / 3; // Ajustado el cálculo del ancho

const MoodModal = ({ visible, onClose, onSelectMood }) => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const sleepMoods = [
    { 
      id: 1, 
      value: 'terrible', 
      emoji: '😫', 
      label: 'Terrible',
      color: '#FF6B6B',
      hours: 4 // Horas de sueño estimadas
    },
    { 
      id: 2, 
      value: 'bad', 
      emoji: '😟', 
      label: 'Mal',
      color: '#FFA07A',
      hours: 5
    },
    { 
      id: 3, 
      value: 'okay', 
      emoji: '😐', 
      label: 'Regular',
      color: '#FFD93D',
      hours: 6
    },
    { 
      id: 4, 
      value: 'good', 
      emoji: '🙂', 
      label: 'Bien',
      color: '#98D8C8',
      hours: 7
    },
    { 
      id: 5, 
      value: 'great', 
      emoji: '😄', 
      label: 'Excelente',
      color: '#4ECDC4',
      hours: 8
    },
  ];

  const handleMoodSelect = async (mood) => {
    try {
      setIsLoading(true);
      setSelectedMood(mood.id);

      // Obtener datos del usuario
      const userData = await tokenManager.getUserData();
      
      // Preparar datos para guardar
      const sleepData = {
        id_estudiante: userData.id,
        fecha_registro: new Date().toISOString().split('T')[0],
        horas_sueno: mood.hours,
        calidad_sueno: mood.value,
        valor_calidad: mood.id,
        emoji: mood.emoji,
        color: mood.color
      };

      // Guardar en la base de datos (simulado)
      console.log('--- Datos de registro de sueño preparados para guardar (API deshabilitada) ---');
      console.log(JSON.stringify(sleepData, null, 2));
      console.log('--------------------------------------------------------------------------');
      // await sleepService.saveSleepRecord(sleepData); // Llamada a la API comentada
      console.log('Simulación de guardado de registro de sueño completada. Verifica el log.');

      if (onSelectMood) {
        onSelectMood(mood);
      }

      setTimeout(() => {
        onClose();
      }, 300);
    } catch (error) {
      console.error('Error al guardar el registro de sueño:', error);
      // Aquí podrías mostrar un mensaje de error al usuario
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <LinearGradient
            colors={['#ffffff', '#f8f9fa']}
            style={styles.gradientContainer}
          >
            <View style={styles.headerContainer}>
              <Text style={styles.title}>¿Cómo dormiste hoy?</Text>
              <Text style={styles.subtitle}>Selecciona la calidad de tu sueño</Text>
            </View>
            
            <View style={styles.moodContainer}>
              {sleepMoods.map((mood) => (
                <TouchableOpacity
                  key={mood.id}
                  style={[
                    styles.moodOption,
                    selectedMood === mood.id && styles.selectedMood,
                    { borderColor: mood.color }
                  ]}
                  onPress={() => handleMoodSelect(mood)}
                >
                  <View style={[styles.emojiContainer, { backgroundColor: `${mood.color}20` }]}>
                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                  </View>
                  <Text 
                    style={[styles.moodLabel, { color: mood.color }]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                  >
                    {mood.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </LinearGradient>
        </View>
      </View>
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
    width: width * 0.9,
    maxWidth: 400,
    borderRadius: 25,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  gradientContainer: {
    padding: 20,
  },
  headerContainer: {
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins-Bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    textAlign: 'center',
  },
  moodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    gap: 10,
  },
  moodOption: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 20,
    width: ITEM_WIDTH,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: 'transparent',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  selectedMood: {
    backgroundColor: 'white',
    transform: [{ scale: 1.05 }],
  },
  emojiContainer: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  moodEmoji: {
    fontSize: 32,
  },
  moodLabel: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    textAlign: 'center',
    width: '100%',
  },
});

export default MoodModal;