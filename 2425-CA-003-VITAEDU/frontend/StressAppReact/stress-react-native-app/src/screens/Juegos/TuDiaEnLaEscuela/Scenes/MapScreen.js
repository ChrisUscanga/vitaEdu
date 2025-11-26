import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ImageBackground, ScrollView, Dimensions, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';

const { width, height } = Dimensions.get('window');

const MapScreen = ({ onStartChallenge }) => {
  // Array de desafíos con posiciones aproximadas en la imagen de mapa
  // Ajusta las posiciones (top, left) según la imagen y el tamaño de los botones
  const challenges = [
    { id: 'despertar', name: 'Día 1', unlocked: true, scene: 'despertar', position: { top: height * 0.80, left: width * 0.45 } }, // Subido un poco más
    { id: 'desayuno', name: 'Día 2', unlocked: false, scene: 'desayuno', position: { top: height * 0.70, left: width * 0.3 } },
    { id: 'camino', name: 'Día 3', unlocked: false, scene: 'camino', position: { top: height * 0.55, left: width * 0.55 } },
    { id: 'clases', name: 'Día 4', unlocked: false, scene: 'clases', position: { top: height * 0.35, left: width * 0.3 } },
    { id: 'recreo', name: 'Día 5', unlocked: false, scene: 'recreo', position: { top: height * 0.15, left: width * 0.4 } },
  ];

  return (
    <ImageBackground 
      source={require('../../../../../assets/img/juegos/diaEscuela/img/descarga.jpeg')} // Tu imagen de mapa
      style={styles.background}
      resizeMode="cover"
    >
      {/* Usamos un View como contenedor para los elementos con posición absoluta */}
      <View style={styles.overlayContainer}>
         {/* No usamos ScrollView si los elementos son posicionados absolutamente y queremos pantalla completa */}
        {/* Puedes centrar el título y subtítulo si deseas, o mantenerlos arriba */}
        <Text style={styles.title}>Desafíos del día de hoy</Text>
        <Text style={styles.subtitle}>Selecciona un día para jugar</Text>

        {/* Renderizar los botones con posición absoluta */}
        {challenges.map((challenge) => (
          <TouchableOpacity
            key={challenge.id}
            style={[styles.challengeButton, challenge.position, !challenge.unlocked && styles.lockedButton]}
            onPress={() => challenge.unlocked && onStartChallenge(challenge.scene)}
            disabled={!challenge.unlocked}
          >
            <Text style={styles.buttonText}>{challenge.name}</Text>
            {!challenge.unlocked && <Ionicons name="lock-closed" size={20} color="#fff" style={styles.lockIcon} />} 
          </TouchableOpacity>
        ))}
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    // Aseguramos que no haya padding ni margin en el contenedor principal si lo hubiera
    // position: 'absolute', // A veces útil para asegurarse de que cubre todo
    // top: 0, left: 0, bottom: 0, right: 0,
  },
   overlayContainer: { // Contenedor para los elementos posicionados absolutamente
     flex: 1,
     width: '100%',
     height: '100%',
     position: 'relative', // Necesario para posicionar hijos de forma absoluta
     paddingTop: Constants.statusBarHeight, // Añade padding superior para evitar que el contenido se esconda bajo la barra de estado
   },
  // Eliminamos scrollViewContent ya que no usamos ScrollView para posicionamiento absoluto
  // scrollViewContent: {
  //   flexGrow: 1,
  // },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff', 
    marginBottom: 10,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
     // Posiciona el título y subtítulo si quieres que estén sobre el mapa
     position: 'absolute',
     top: Constants.statusBarHeight + 20, // Ajusta la posición considerando la barra de estado
     left: 0,
     right: 0,
     zIndex: 10,
  },
  subtitle: {
    fontSize: 20,
    color: '#eee', 
    marginBottom: 40,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
     // Posiciona el subtítulo
     position: 'absolute',
     top: Constants.statusBarHeight + 70, // Ajusta la posición
     left: 0,
     right: 0,
     zIndex: 10,
  },
  challengeButton: {
    backgroundColor: 'rgba(0, 123, 255, 0.7)', // Un azul semi-transparente
    borderRadius: 30, // Para hacerlo redondo (ajusta según padding/size)
    width: 60, // Define un tamaño fijo
    height: 60,
    padding: 0, // Remueve padding para control total del tamaño
    marginVertical: 0, // Remueve margin si usas position: 'absolute'
    position: 'absolute', // Usa absolute para posicionarlos en el mapa
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
    borderWidth: 2, // Borde para destacar
    borderColor: '#fff',
  },
  lockedButton: {
    backgroundColor: 'rgba(108, 117, 125, 0.7)', // Color gris semi-transparente para bloqueado
    borderColor: '#bbb',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff', // Texto blanco para que se vea sobre el fondo
    textAlign: 'center',
  },
  lockIcon: {
    marginTop: 2,
  }
});

export default MapScreen; 