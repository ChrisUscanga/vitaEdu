import React from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Para el icono de correr

const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      {/* Puedes usar ActivityIndicator o un icono animado */}
      {/* <Ionicons name="walk-outline" size={80} color="#007bff" /> */}
      <Text style={styles.loadingText}>Cargando desafío...</Text>
      <ActivityIndicator size="large" color="#0000ff" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff', // Fondo similar al del juego
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    marginTop: 20,
    color: '#333',
  },
});

export default LoadingScreen; 