import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import fonts from '../constants/fonts';

const CARD_RADIUS = 24;

const TestCard = React.memo(({ 
  test, 
  onPress, 
  isActive = false, 
  isCompleted = false,
  isLoading = false 
}) => {
  return (
    <View style={styles.shadowContainer}> {/* Ya no se usa isActive ni activeShadow */}
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        activeOpacity={0.92}
        disabled={isLoading}
      >
        <LinearGradient
          colors={test.gradient || ['#667eea', '#764ba2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientCard}
        >
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Ionicons name={test.icon || 'clipboard-outline'} size={24} color="#fff" />
            </View>
            {test.isNew && (
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NUEVO</Text>
              </View>
            )}
          </View>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">{test.titulo}</Text>
          <Text style={styles.description} numberOfLines={1} ellipsizeMode="tail">{test.descripcion}</Text>
          {isCompleted ? (
            <View style={styles.completedBadge}>
              <Ionicons name="checkmark-circle" size={16} color="#28a745" style={{ marginRight: 4 }} />
              <Text style={styles.completedBadgeText}>Realizado</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={[styles.startButton, isLoading && styles.startButtonDisabled]}
              onPress={onPress}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <ActivityIndicator size="small" color="#fff" style={{ marginRight: 8 }} />
                  <Text style={styles.startButtonText}>Cargando...</Text>
                </>
              ) : (
                <>
                  <Text style={styles.startButtonText}>Comenzar</Text>
                  <Ionicons name="arrow-forward" size={16} color="#fff" />
                </>
              )}
            </TouchableOpacity>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  shadowContainer: {
    borderRadius: CARD_RADIUS,
    marginHorizontal: 12,
    marginVertical: 0, // Eliminado para evitar espacio extra
    // Sombra eliminada
    backgroundColor: 'transparent',
    width: 300,
    maxWidth: 300,
  },
  activeShadow: {
    shadowOpacity: 0.28,
    elevation: 16,
    transform: [{ scale: 1.03 }],
  },
  card: {
    borderRadius: CARD_RADIUS,
    overflow: 'hidden',
    backgroundColor: 'transparent',
    // flex: 1, // eliminado
  },
  gradientCard: {
    borderRadius: CARD_RADIUS,
    paddingVertical: 14,
    paddingHorizontal: 16,
    minHeight: 180,
    justifyContent: 'flex-start',
    marginVertical: 0,
    height: undefined,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  newBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  newBadgeText: {
    color: '#333',
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#fff',
    marginBottom: 4,
    lineHeight: 22,
  },
  description: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 16,
    marginBottom: 0,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(40, 167, 69, 0.25)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 24,
    alignSelf: 'flex-start',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  completedBadgeText: {
    color: '#28a745',
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 24,
    alignSelf: 'flex-start',
    marginTop: 8,
    marginBottom: 0,
    // Sombra eliminada
  },
  startButtonDisabled: {
    opacity: 0.7,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    marginRight: 10,
  },
});

export default TestCard; 