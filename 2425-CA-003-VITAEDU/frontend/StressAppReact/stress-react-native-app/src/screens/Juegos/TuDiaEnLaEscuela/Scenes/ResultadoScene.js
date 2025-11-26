import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Constants from 'expo-constants';

const ResultadoScene = ({ totalScore, onRestart, onSaveResult, onViewTips }) => {
  const getResultInfo = (score) => {
    if (score >= 5) {
      return { emoji: '😃', text: '¡Excelente! Tu estado emocional parece saludable.', color: '#4CAF50' };
    } else if (score >= 3) {
      return { emoji: '😐', text: 'Parece que tienes algo de baja energía.', color: '#FFD700' };
    } else {
      return { emoji: '😞', text: 'Podría haber señales de un estado emocional bajo.', color: '#FF6347' };
    }
  };

  const resultInfo = getResultInfo(totalScore);

  return (
    <LinearGradient
      colors={['#a1c4fd', '#c2e9fb']}
      style={styles.gradientContainer}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} style={styles.scrollView}>
        <View style={styles.card}>
          <Text style={styles.title}>Resultados del Día</Text>
          
          <View style={styles.scoreContainer}>
            <Text style={[styles.resultEmoji, { color: resultInfo.color }]}>{resultInfo.emoji}</Text>
            <Text style={styles.scoreText}>Puntaje: {totalScore}</Text>
            <Text style={[styles.emotionalStateText, { color: resultInfo.color }]}>{resultInfo.text}</Text>
          </View>

          <Text style={styles.disclaimerText}>
            Este resultado es una guía, no un diagnóstico. Si necesitas ayuda, habla con un adulto de confianza o un profesional.
          </Text>

          <TouchableOpacity style={styles.button} onPress={onViewTips}>
            <Text style={styles.buttonText}>Ver Consejos</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.restartButton]} onPress={onRestart}>
            <Text style={[styles.buttonText, styles.restartButtonText]}>Volver a jugar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    paddingTop: Constants.statusBarHeight + 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    width: '90%',
    maxWidth: 450,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 25,
    textAlign: 'center',
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  resultEmoji: {
    fontSize: 70,
    marginBottom: 15,
  },
  scoreText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 10,
  },
  emotionalStateText: {
    fontSize: 20,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  disclaimerText: {
    fontSize: 15,
    color: '#777',
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 35,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#5a8ac7',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginTop: 12,
    width: '95%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 19,
    fontWeight: 'bold',
  },
  restartButton: {
    backgroundColor: '#a0a0a0',
    marginTop: 20,
  },
  restartButtonText: {
    color: '#fff',
  },
});

export default ResultadoScene; 