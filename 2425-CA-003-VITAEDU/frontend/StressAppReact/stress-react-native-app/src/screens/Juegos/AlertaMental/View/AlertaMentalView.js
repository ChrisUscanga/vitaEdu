import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Tooltip from 'react-native-walkthrough-tooltip';

// Componente de vista para el juego Alerta Mental
// Recibe el estado del juego y manejadores de eventos como props
const AlertaMentalView = ({ gameState, onShapePress, onStartPress, averageReactionTime, alertnessLevel, shapePosition, bestReactions }) => {
  const [showTutorial, setShowTutorial] = useState(true);
  const [countdown, setCountdown] = useState(3);
  const fadeAnim = new Animated.Value(1);

  useEffect(() => {
    if (gameState === 'wait') {
      setCountdown(3);
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameState]);

  useEffect(() => {
    if (countdown > 0) {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0.5,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [countdown]);

  const renderContent = () => {
    switch (gameState) {
      case 'idle':
        return (
          <View style={styles.messageContainer}>
            <Tooltip
              isVisible={showTutorial}
              content={
                <View style={styles.tooltipContent}>
                  <Text style={styles.tooltipTitle}>¡Bienvenido a Alerta Mental!</Text>
                  <Text style={styles.tooltipText}>
                    Este juego mide tu tiempo de reacción. Cuando aparezca el círculo, tócalo lo más rápido posible.
                  </Text>
                  <TouchableOpacity 
                    style={styles.tooltipButton}
                    onPress={() => setShowTutorial(false)}
                  >
                    <Text style={styles.tooltipButtonText}>Entendido</Text>
                  </TouchableOpacity>
                </View>
              }
              placement="center"
              onClose={() => setShowTutorial(false)}
            >
              <View>
                <Text style={styles.messageText}>Toca el botón para empezar</Text>
                <TouchableOpacity style={styles.startButton} onPress={onStartPress}>
                  <Text style={styles.startButtonText}>Comenzar</Text>
                </TouchableOpacity>
              </View>
            </Tooltip>
          </View>
        );
      case 'wait':
        return (
          <View style={styles.messageContainer}>
            <Animated.Text style={[styles.countdownText, { opacity: fadeAnim }]}>
              {countdown}
            </Animated.Text>
          </View>
        );
      case 'present':
        return (
          <Tooltip
            isVisible={showTutorial}
            content={
              <View style={styles.tooltipContent}>
                <Text style={styles.tooltipTitle}>¡Toca el círculo!</Text>
                <Text style={styles.tooltipText}>
                  Cuando veas el círculo azul, tócalo lo más rápido que puedas.{'\n\n'}
                  Tu tiempo de reacción se medirá en milisegundos.{'\n\n'}
                  ¡Cuanto más rápido toques, mejor será tu puntuación!
                </Text>
                <TouchableOpacity 
                  style={styles.tooltipButton}
                  onPress={() => setShowTutorial(false)}
                >
                  <Text style={styles.tooltipButtonText}>Entendido</Text>
                </TouchableOpacity>
              </View>
            }
            placement="center"
            onClose={() => setShowTutorial(false)}
          >
            <TouchableOpacity
              style={[styles.shapeButton, { left: shapePosition.x, top: shapePosition.y }]}
              onPress={onShapePress}
              activeOpacity={1}
            >
              <View style={styles.shapeCircle} />
            </TouchableOpacity>
          </Tooltip>
        );
      case 'reaction':
         return (
          <View style={styles.messageContainer}>
            <Text style={styles.messageText}>¡Rápido! Toca el círculo.</Text>
          </View>
         );
       case 'too_soon':
         return (
           <View style={styles.messageContainer}>
             <Text style={[styles.messageText, styles.tooSoonText]}>¡Demasiado pronto!</Text>
              <TouchableOpacity style={styles.startButton} onPress={onStartPress}>
               <Text style={styles.startButtonText}>Intentar de nuevo</Text>
             </TouchableOpacity>
           </View>
         );
      case 'result':
        const { emoji, color, interpretation } = alertnessLevel;
        return (
          <ScrollView style={styles.resultContainer}>
            <LinearGradient
              colors={['#05abc4', '#0077ff']}
              style={styles.resultHeader}
            >
              <View style={styles.resultHeaderContent}>
                <Text style={styles.resultTitle}>¡Juego Terminado!</Text>
                <Text style={styles.resultSubtitle}>Resultados de tu prueba</Text>
              </View>
            </LinearGradient>

            <View style={styles.resultContent}>
              <View style={styles.resultCard}>
                <Text style={styles.resultLabel}>Tiempo promedio de reacción</Text>
                <Text style={styles.resultValue}>{averageReactionTime.toFixed(0)} ms</Text>
              </View>

              <View style={[styles.resultCard, { backgroundColor: color + '20' }]}>
                <Text style={styles.resultLabel}>Nivel de Alerta</Text>
                <Text style={[styles.alertnessText, { color }]}>
                  {emoji} {interpretation}
                </Text>
              </View>

              <View style={styles.bestReactionsContainer}>
                <Text style={styles.bestReactionsTitle}>Mejores Tiempos</Text>
                {bestReactions.map((time, index) => (
                  <View key={index} style={styles.bestReactionRow}>
                    <Text style={styles.bestReactionRank}>#{index + 1}</Text>
                    <Text style={styles.bestReactionTime}>{time.toFixed(0)} ms</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity style={styles.startButton} onPress={onStartPress}>
                <Text style={styles.startButtonText}>Jugar de nuevo</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0', // Fondo base del área de juego
    padding: 20,
  },
  messageContainer: {
    position: 'absolute', // Posicionamiento absoluto para no interferir con la figura
    top: '30%', // Ajustar según sea necesario para centrar verticalmente o colocar arriba
    left: 0,
    right: 0,
    alignItems: 'center', // Centrar contenido horizontalmente
    zIndex: 1, // Asegurar que los mensajes estén por encima de la figura si se superponen
  },
  messageText: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  startButton: {
    backgroundColor: '#05abc4',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  shapeButton: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  shapeCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#05abc4',
  },
  tooSoonText:{
    color: '#ff4444',
    fontWeight: 'bold',
  },
  resultContainer: {
    flex: 1,
  },
  resultHeader: {
    width: '100%',
    paddingTop: 40,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  resultHeaderContent: {
    paddingHorizontal: 20,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  resultSubtitle: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginTop: 8,
  },
  resultContent: {
    padding: 20,
  },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  alertnessText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  bestReactionsContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bestReactionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  bestReactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  bestReactionRank: {
    fontSize: 16,
    color: '#666',
  },
  bestReactionTime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  tooltipContent: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 15,
    width: 320,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tooltipTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  tooltipText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 24,
  },
  tooltipButton: {
    backgroundColor: '#05abc4',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  tooltipButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  countdownText: {
    fontSize: 120,
    fontWeight: 'bold',
    color: '#05abc4',
  },
});

export default AlertaMentalView; 