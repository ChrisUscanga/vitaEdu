import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, Platform, StatusBar, Dimensions, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { testService } from '../../../../api/testService';
import { useUser } from '../../../../utils/userContext';
import fonts from '../../../../constants/fonts';
import TestCard from '../../../../components/TestCard';
import PaginationDots from '../../../../components/PaginationDots';
import { useTestLoading } from '../../../../hooks/useTestLoading';
import TestRealizadoCard from '../../../../components/TestRealizadoCard';

const { width: screenWidth } = Dimensions.get('window');
const CARD_HEIGHT = 180; // Debe coincidir con el minHeight del card

export default function TestScreen() {
  const navigation = useNavigation();
  const { userData } = useUser();
  const [activeSlide, setActiveSlide] = useState(0);
  const [testRealizado, setTestRealizado] = useState(false);
  const [tests, setTests] = useState([]); // Inicializar como array vacío
  const [testsRealizados, setTestsRealizados] = useState([]);
  const [loading, setLoading] = useState(false);
  const { loadingTest, startTestLoading, stopTestLoading } = useTestLoading();

  // Solo hacer la petición si el usuario está autenticado
  useEffect(() => {
    const fetchTests = async () => {
      if (!userData) {
        console.log('No hay usuario autenticado, saltando carga de tests');
        return;
      }
      try {
        setLoading(true);
        console.log('Intentando obtener tests de la API...');
        const testsData = await testService.getTests();
        setTests(testsData || []);
        // Obtener tests realizados
        const realizados = await testService.getTestsRealizados();
        setTestsRealizados(realizados || []);
        console.log('Tests realizados obtenidos:', realizados);
      } catch (error) {
        console.error('Error cargando tests:', error);
        setTests(testService.getTestData());
        setTestsRealizados([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTests();
  }, [userData]);

  useFocusEffect(
    React.useCallback(() => {
      // Si venimos de CuestionarioScreen y el test fue completado, marcar como realizado
      if (navigation.getState().routes.some(r => r.name === 'Cuestionario')) {
        setTestRealizado(true);
      }
    }, [navigation])
  );

  const handleTestPress = useCallback(async (item) => {
    if (loadingTest) return; // Evitar múltiples clicks
    try {
      startTestLoading();
      console.log('Obteniendo test completo para:', item.titulo);
      const testCompleto = await testService.getTestById(item.id);
      navigation.navigate('Cuestionario', { test: testCompleto });
    } catch (error) {
      console.error('Error obteniendo test completo, usando test básico:', error);
      // Si falla, usar el test básico
      navigation.navigate('Cuestionario', { test: item });
    } finally {
      stopTestLoading();
    }
  }, [loadingTest, navigation, startTestLoading, stopTestLoading]);

  const renderNewTestItem = useCallback(({ item, index }) => {
    return (
      <TestCard
        test={item}
        onPress={() => handleTestPress(item)}
        isActive={activeSlide === index}
        isCompleted={testRealizado}
        isLoading={loadingTest}
      />
    );
  }, [activeSlide, testRealizado, loadingTest, handleTestPress]);

    // Mostrar loading sutil mientras se cargan los tests
  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Tests</Text>
        </View>
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tests Disponibles</Text>
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#05abc4" />
              <Text style={styles.loadingText}>Cargando tests...</Text>
            </View>
        </View>
        </ScrollView>
    </View>
  );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {/* Encabezado mejorado */}
      <View style={styles.headerUX}>
        <Text style={styles.titleUX}>¡Evalúa tu Estrés Académico!</Text>
        <Text style={styles.subtitleUX}>Responde un test y obtén recomendaciones personalizadas</Text>
      </View>
      <View style={styles.cardsSectionUX}>
        {tests && tests.length > 0 ? (
          <>
      <FlatList
              data={tests}
        renderItem={renderNewTestItem}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
              pagingEnabled
              decelerationRate="fast"
              snapToInterval={screenWidth - 20}
              snapToAlignment="center"
              onMomentumScrollEnd={(event) => {
                const index = Math.round(event.nativeEvent.contentOffset.x / (screenWidth - 20));
                setActiveSlide(index);
              }}
              contentContainerStyle={{ paddingHorizontal: 0, marginVertical: 0, height: CARD_HEIGHT }}
              getItemLayout={(data, index) => ({
                length: CARD_HEIGHT,
                offset: CARD_HEIGHT * index,
                index,
              })}
              removeClippedSubviews={true}
              maxToRenderPerBatch={3}
              windowSize={5}
              initialNumToRender={1}
              style={{ height: CARD_HEIGHT, marginVertical: 0, paddingVertical: 0 }}
            />
            <PaginationDots
              totalItems={tests.length}
              activeIndex={activeSlide}
            />
          </>
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="clipboard-outline" size={48} color="#ccc" />
            <Text style={styles.emptyText}>Cargando tests...</Text>
          </View>
        )}
      </View>

      {/* Sección de Tests Realizados con estilo UX/UI */}
      <View style={styles.completedSectionUX}>
        <View style={styles.completedScrollContainer}>
          <ScrollView
            style={{ width: '100%' }}
            contentContainerStyle={{ paddingBottom: 20 }}
            showsVerticalScrollIndicator={true}
          >
            <Text style={styles.titleUX}>Tests Realizados</Text>
            <Text style={styles.subtitleUX}>Aquí verás el historial de tus tests completados</Text>
            {testsRealizados && testsRealizados.length > 0 ? (
              testsRealizados.map((item, idx) => (
                <TestRealizadoCard
                  key={item.id || idx}
                  nombre={item.test?.titulo || 'Test'}
                  resultado={item.resultado}
                  fecha={item.fechaAsignacion}
                  test={item.test}
                />
              ))
            ) : (
              <Text style={styles.subtitleUX}>Próximamente: Historial de tests realizados</Text>
            )}
    </ScrollView>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: '#333',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: fonts.semiBold,
    color: '#333',
    marginBottom: 15,
  },
  sliderContainer: {
    paddingHorizontal: 0,
  },
  completedTestsContainer: {
    marginTop: 10,
  },
  comingSoonText: {
    textAlign: 'center',
    color: '#999',
    fontFamily: fonts.regular,
    fontSize: 14,
    fontStyle: 'italic',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  errorText: {
    marginTop: 10,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#05abc4',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: fonts.semiBold,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 10,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: '#999',
    textAlign: 'center',
  },
  headerUX: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22, // Un poco más de separación
    paddingHorizontal: 10,
  },
  titleUX: {
    fontFamily: 'Poppins-Bold',
    fontSize: 30, // Un poco más grande
    color: '#05abc4',
    textAlign: 'center',
    marginBottom: 8, // Más separación con el subtítulo
    letterSpacing: 0.2,
  },
  subtitleUX: {
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    color: '#888',
    textAlign: 'center',
    marginBottom: 0,
    letterSpacing: 0.1,
  },
  cardsSectionUX: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    minHeight: CARD_HEIGHT + 40,
  },
  completedSectionUX: {
    width: '100%',
    marginTop: 30,
    marginBottom: 18,
    paddingHorizontal: 10,
    // Quita alignItems y justifyContent aquí para que el scroll ocupe todo el ancho
  },
  completedScrollContainer: {
    width: '100%',
    maxHeight: 320, // Puedes ajustar este valor si quieres más o menos altura
    minHeight: 120,
    alignSelf: 'stretch',
  },
});