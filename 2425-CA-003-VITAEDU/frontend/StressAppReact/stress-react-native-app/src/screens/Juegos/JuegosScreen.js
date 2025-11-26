import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import fonts from '../../constants/fonts'; // Asegúrate de que la ruta sea correcta

export default function JuegosScreen({ navigation }) {

  const handleGamePress = (gameScreenName) => {
    navigation.navigate(gameScreenName);
  };

  // Lista de juegos disponibles
  const games = [
    { id: 'alerta_mental', name: 'Alerta Mental', description: 'Evalúa tu tiempo de reacción y fatiga.', screen: 'AlertaMentalGame' },
    { id: 'tu_dia_escuela', name: 'Tu Día en la Escuela', description: 'Simula un día escolar y estima tu estado emocional.', screen: 'TuDiaEnLaEscuela' },
    // Agregar otros juegos aquí en el futuro
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>Videojuegos</Text>
        <Text style={styles.headerSubtitle}>Selecciona un juego para comenzar</Text>

        {games.map((game) => (
          <TouchableOpacity
            key={game.id}
            style={styles.gameItem}
            onPress={() => handleGamePress(game.screen)}
            activeOpacity={0.8}
          >
            <View style={styles.gameIconContainer}>
               {/* Puedes usar diferentes iconos para cada juego */}
              <Ionicons name="game-controller-outline" size={24} color="#05abc4" />
            </View>
            <View style={styles.gameInfo}>
              <Text style={styles.gameName}>{game.name}</Text>
              <Text style={styles.gameDescription}>{game.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
        ))}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  scrollContent: {
    paddingTop: 20,
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
   headerTitle: { // Nuevo estilo para el título de la pantalla
     fontSize: 26,
     fontFamily: fonts.bold,
     color: '#333',
     marginBottom: 5,
     textAlign: 'center', // Centrar el título
   },
   headerSubtitle: { // Nuevo estilo para el subtítulo
     fontSize: 16,
     fontFamily: fonts.regular,
     color: '#666',
     textAlign: 'center', // Centrar el subtítulo
     marginBottom: 20,
   },
  gameItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
   gameIconContainer: {
     marginRight: 15,
     backgroundColor: '#e0f7fa', // Fondo suave para el icono
     borderRadius: 20,
     padding: 8,
   },
  gameInfo: {
    flex: 1,
    marginRight: 10,
  },
  gameName: {
    fontSize: 18,
    fontFamily: fonts.semiBold,
    color: '#222',
    marginBottom: 4,
  },
  gameDescription: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: '#555',
  },
}); 