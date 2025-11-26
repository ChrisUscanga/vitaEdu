import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image, ImageBackground, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';

const { width, height } = Dimensions.get('window');

const CaminoScene = ({ onAnswer, navigation }) => {
  const handleAnswer = (points) => {
    onAnswer('camino', points);
  };

   const handleGoBack = () => {
    console.log("Go Back pressed"); // Placeholder
  };

  return (
    <ImageBackground 
      source={require('../../../../../assets/img/juegos/diaEscuela/img/esena3.jpeg')} // Nuevo fondo
      style={styles.background}
      resizeMode="cover"
    >
       {/* Botón de regreso, comentado por ahora */}
       {/* <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
         <Ionicons name="arrow-back" size={24} color="#333" />
       </TouchableOpacity> */}

      <View style={styles.container}>
        <Text style={styles.question}>En el camino, alguien intenta saludarte.</Text>
        <Text style={styles.subtitle}>¿qué haces ahora?</Text>
        
        {/* Imagen del personaje caminando */}
        <Image 
          source={require('../../../../../assets/img/juegos/diaEscuela/img/run.png')} // Nueva imagen de ilustración
          style={styles.illustration}
          resizeMode="contain"
        />

        <View style={styles.optionsContainer}>
          <TouchableOpacity style={styles.optionButton} onPress={() => handleAnswer(2)}>
            <Text style={styles.emoji}>😊</Text>
            <Text style={styles.optionText}>Sonrío y respondo.</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionButton} onPress={() => handleAnswer(1)}>
            <Text style={styles.emoji}>😐</Text>
            <Text style={styles.optionText}>Lo ignoro sin pensar mucho.</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionButton} onPress={() => handleAnswer(0)}>
            <Text style={styles.emoji}>😕</Text>
            <Text style={styles.optionText}>Evito el contacto completamente.</Text>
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
    paddingTop: Constants.statusBarHeight + 20, // Espacio para la barra de estado y margen superior
    paddingHorizontal: 20, // Espaciado lateral
    // justifyContent: 'center', // Eliminar si no se necesita centrado vertical completo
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
    marginBottom: 10, // Espacio después de la pregunta
    color: '#333', // Considera el color del nuevo fondo
    paddingHorizontal: 20,
  },
   subtitle: { // Estilo para el subtítulo
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30, // Espacio después del subtítulo
    color: '#555', // Considera el color del nuevo fondo
  },
  illustration: {
     width: width * 0.5, // Ajusta tamaño según la imagen
     height: width * 0.5, // Mantén proporción si es cuadrada
    marginBottom: 40, // Espacio después de la imagen
    alignSelf: 'center',
  },
  optionsContainer: {
    width: '100%',
    // paddingHorizontal: 20, // Ya se agregó al contenedor principal
  },
  optionButton: {
    flexDirection: 'row',
    backgroundColor: '#fff', // Fondo blanco para los botones
    borderRadius: 30, // Bordes redondeados
    paddingVertical: 20, // Padding vertical
    paddingHorizontal: 20, // Padding horizontal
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

export default CaminoScene; 