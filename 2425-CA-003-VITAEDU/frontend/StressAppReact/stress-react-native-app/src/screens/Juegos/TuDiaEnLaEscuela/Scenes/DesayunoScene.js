import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image, ImageBackground, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';

const { width, height } = Dimensions.get('window');

const DesayunoScene = ({ onAnswer, navigation }) => {
  const handleAnswer = (points) => {
    onAnswer('desayuno', points);
  };

  const handleGoBack = () => {
    console.log("Go Back pressed");
  };

  return (
    <ImageBackground 
      source={require('../../../../../assets/img/juegos/diaEscuela/img/esena2.jpeg')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Botón de regreso, comentado por ahora */}
      {/* <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
        <Ionicons name="arrow-back" size={24} color="#333" />
      </TouchableOpacity> */}

      <View style={styles.container}>
        <Text style={styles.question}>Es hora de nutrir tu cuerpo y mente.</Text>
        <Text style={styles.subtitle}>¿Qué decides hacer ahora?</Text>
        
        {/* Imagen del desayuno */}
        <Image 
          source={require('../../../../../assets/img/juegos/diaEscuela/img/desayuno.png')}
          style={styles.illustration}
          resizeMode="contain"
        />

        <View style={styles.optionsContainer}>
          <TouchableOpacity style={styles.optionButton} onPress={() => handleAnswer(2)}>
            <Text style={styles.emoji}>🍳</Text>
            <Text style={styles.optionText}>Como algo rápido y nutritivo.</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionButton} onPress={() => handleAnswer(1)}>
            <Text style={styles.emoji}>🚶‍♂️</Text>
            <Text style={styles.optionText}>Salgo sin comer.</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionButton} onPress={() => handleAnswer(0)}>
            <Text style={styles.emoji}>🤷</Text>
            <Text style={styles.optionText}>Me quedo sin energía para pensar en eso.</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    paddingTop: Constants.statusBarHeight + 20,
    paddingHorizontal: 20,
  },
  backButton: {
    position: 'absolute',
    top: Constants.statusBarHeight + 10,
    left: 10,
    zIndex: 10,
    padding: 10,
  },
  question: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 30,
    color: '#333',
    paddingHorizontal: 20,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },
  illustration: {
    width: width * 0.5,
    height: width * 0.5,
    marginBottom: 40,
    alignSelf: 'center',
  },
  optionsContainer: {
    width: '100%',
  },
  optionButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginVertical: 8,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  emoji: {
    fontSize: 24,
    marginRight: 15,
  },
  optionText: {
    fontSize: 18,
    color: '#333',
    flex: 1,
  },
});

export default DesayunoScene; 