import React, { useRef } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import useTuDiaEnLaEscuelaGame from './Logic/useTuDiaEnLaEscuelaGame';
import DespertarScene from './Scenes/DespertarScene';
import DesayunoScene from './Scenes/DesayunoScene';
import CaminoScene from './Scenes/CaminoScene';
import ClasesScene from './Scenes/ClasesScene';
import RecreoScene from './Scenes/RecreoScene';
import ResultadoScene from './Scenes/ResultadoScene';
import MapScreen from './Scenes/MapScreen';
import LoadingScreen from './Scenes/LoadingScreen';

const { width } = Dimensions.get('window');

const TuDiaEnLaEscuelaScreen = () => {
  const { gameState, startGame, handleAnswer, resetGame, saveResult, viewTips, startChallenge } = useTuDiaEnLaEscuelaGame();

  // Animaciones
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const animateOut = (callback) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -width,
        duration: 300,
        useNativeDriver: true,
      })
    ]).start(callback);
  };

  const animateIn = () => {
    slideAnim.setValue(width);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      })
    ]).start();
  };

  const renderScene = () => {
    switch (gameState.currentScene) {
      case 'inicio':
        return (
          <View style={styles.inicioContainer}>
            <Text style={styles.title}>🏫 Tu día en la escuela</Text>
            <Text style={styles.subtitle}>Toma decisiones y ve cómo afecta tu energía</Text>
            <TouchableOpacity style={styles.startButton} onPress={startGame}>
              <Text style={styles.startButtonText}>Comenzar</Text>
            </TouchableOpacity>
          </View>
        );
      case 'despertar':
        return <DespertarScene onAnswer={(scene, points) => { animateOut(() => handleAnswer(scene, points)); }} />;
      case 'desayuno':
        return <DesayunoScene onAnswer={(scene, points) => { animateOut(() => handleAnswer(scene, points)); }} />;
      case 'camino':
        return <CaminoScene onAnswer={(scene, points) => { animateOut(() => handleAnswer(scene, points)); }} />;
      case 'clases':
        return <ClasesScene onAnswer={(scene, points) => { animateOut(() => handleAnswer(scene, points)); }} />;
      case 'recreo':
        return <RecreoScene onAnswer={(scene, points) => { animateOut(() => handleAnswer(scene, points)); }} />;
      case 'resultado':
        return (
          <ResultadoScene 
            totalScore={gameState.score} 
            onRestart={resetGame} 
            onSaveResult={saveResult}
            onViewTips={viewTips}
          />
        );
      case 'mapa':
        return <MapScreen onStartChallenge={(challengeId) => { animateOut(() => startChallenge(challengeId)); }} />;
      case 'loading':
        return <LoadingScreen />;
      default:
        return null;
    }
  };

  React.useEffect(() => {
    if (gameState.currentScene !== 'loading') {
      animateIn();
    }
  }, [gameState.currentScene]);

  return (
    <LinearGradient
      colors={['#a1c4fd', '#c2e9fb']}
      style={styles.container}
    >
      {gameState.currentScene === 'loading' ? (
        <LoadingScreen />
      ) : (
        <Animated.View 
          style={[
            styles.content, 
            { 
              opacity: fadeAnim,
              transform: [{ translateX: slideAnim }]
            }
          ]}
        >
          {renderScene()}
        </Animated.View>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  content: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inicioContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#555',
    marginBottom: 40,
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default TuDiaEnLaEscuelaScreen; 