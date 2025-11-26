import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList, Image, Platform, StatusBar, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import MoodModal from '../../../../components/Modal/MoodModal';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../../../../utils/userContext';
import AvatarPlaceholder from '../../../../components/AvatarPlaceholder';
import { SPACING } from '../../../../constants/spacing';
import fonts from '../../../../constants/fonts';

const quickActions = [
  { id: '1', icon: 'brain-outline', title: 'Nivel de Estrés', color: '#FF6B6B' },
  { id: '2', icon: 'bed-outline', title: 'Nivel de Sueño', color: '#4ECDC4' },
  { id: '3', icon: 'game-controller-outline', title: 'Juegos', color: '#45B7D1' },
  { id: '4', icon: 'musical-notes-outline', title: 'Música', color: '#96CEB4' },
  { id: '5', icon: 'heart-outline', title: 'Ritmo Cardíaco', color: '#FF7F50' },
];

// Tip motivacional del día
const dailyTip = {
  text: 'Recuerda: Respirar profundo y tomar pausas cortas puede ayudarte a reducir el estrés. ¡Tú puedes con todo!',
  icon: '🌱',
};

const sliderData = [
  {
    id: '1',
    image: require('../../../../../assets/img/inicio/estresQueHacer.png'),
    title: '¿Qué hacer ante el estrés?',
    subtitle: 'Consejos prácticos para tu día a día',
  },
  {
    id: '2',
    image: require('../../../../../assets/img/inicio/estresTrabajo.png'),
    title: 'Estrés en el trabajo',
    subtitle: 'Aprende a gestionarlo',
  },
  {
    id: '3',
    image: require('../../../../../assets/img/inicio/tecnicaMeditacion.png'),
    title: 'Técnica de meditación',
    subtitle: 'Relájate y respira',
  },
];

const { width } = Dimensions.get('window');
const SLIDER_WIDTH = width;
const CARD_WIDTH = width * 0.75;
const CARD_HEIGHT = 170;

export default function HomeScreen() {
  const navigation = useNavigation();
  const [showMoodModal, setShowMoodModal] = useState(true);
  const { userData, loading, error } = useUser();
  // Simulación de nivel de estrés y emoji
  const stressLevel = 45;
  const stressEmoji = '😟';

  useEffect(() => {
    setShowMoodModal(true);
  }, []);

  const handleMoodSelect = (mood) => {
    setShowMoodModal(false);
  };

  const handleQuickActionPress = (item) => {
    if (item.id === '1') {
      // Nivel de Estrés
      navigation.navigate('TestsAlgoritmo');
    } else if (item.id === '3') {
      // Juegos
      navigation.navigate('Juegos');
    } else {
      // Próximamente
      // showToast && showToast.info && showToast.info('¡Próximamente!'); // This line was not in the edit, so it's removed.
    }
  };

  const renderQuickActionItem = ({ item }) => (
    <TouchableOpacity style={[styles.quickActionCard, { backgroundColor: item.color }]} onPress={() => handleQuickActionPress(item)}>
      <View style={styles.iconContainer}>
        <Ionicons name={item.icon} size={28} color="white" />
      </View>
      <Text style={styles.quickActionText}>{item.title}</Text>
      {(item.id === '2' || item.id === '4' || item.id === '5') && (
        <View style={styles.badgeProximamenteSmall}>
          <Text style={styles.badgeProximamenteText}>Próximamente</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  // Nuevo Slider de Tests Próximos
  const renderSliderCard = ({ item }) => (
    <View style={styles.sliderCardContainer}>
      <Image source={item.image} style={styles.sliderCardImage} resizeMode="cover" />
      <View style={styles.sliderCardOverlay} />
      {/* Etiqueta Próximamente */}
      <View style={styles.badgeProximamente}>
        <Text style={styles.badgeProximamenteText}>Próximamente</Text>
      </View>
      <View style={styles.sliderCardContent}>
        <Text style={styles.sliderCardTitle}>{item.title}</Text>
        <Text style={styles.sliderCardSubtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );

  // Nuevo Card de Estrés Hoy rediseñado
  const renderStressCard = () => (
    <View style={styles.stressCardRedesigned}>
      <Image
        source={require('../../../../../assets/img/inicio/estadosEstres/sinEstres.png')}
        style={styles.stressImageLarge}
        resizeMode="contain"
      />
      <View style={{ flex: 1, marginLeft: 22 }}>
        <Text style={styles.stressTitleDia}>Mensaje del día</Text>
        <Text style={styles.stressPhraseRedesigned}>
          "Técnica de respiración en 3 pasos: 1) Inhala profundo por la nariz, 2) exhala lento por la boca, 3) relájate y siente cómo baja la tensión."
        </Text>
      </View>
    </View>
  );

  // Card de Tip del Día
  const renderTipCard = () => (
    <LinearGradient
      colors={["#fbc2eb", "#a6c1ee"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.tipCard}
    >
      <Text style={styles.tipIcon}>{dailyTip.icon}</Text>
      <Text style={styles.tipText}>{dailyTip.text}</Text>
    </LinearGradient>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      {/* Header Section fijo */}
      <View style={styles.headerCustom}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          <AvatarPlaceholder
            firstName={userData ? userData.nombre : 'U'}
            lastName={userData ? userData.apellidos : ''}
            size={48}
            fontSize={18}
            backgroundColor="#fff"
            textColor="#05abc4"
          />
          <View style={{ marginLeft: 16 }}>
            <Text style={styles.greetingCustom}>Hola,</Text>
            <Text style={styles.userNameCustom}>{userData ? `${userData.nombre} ${userData.apellidos}` : 'Usuario'}</Text>
          </View>
        </View>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
      {/* Contenido scrollable */}
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <MoodModal
          visible={showMoodModal}
          onClose={() => setShowMoodModal(false)}
          onSelectMood={handleMoodSelect}
        />
        {/* Card de Estrés Hoy */}
        {renderStressCard()}
        {/* Slider de Tests Próximos */}
        <View style={styles.sliderSection}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, paddingHorizontal: 20 }}>
            <Text style={styles.sliderSectionTitle}>Tests próximos</Text>
            <TouchableOpacity>
              <Text style={styles.sliderSeeAll}>Ver todo</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={sliderData}
            renderItem={renderSliderCard}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 20, paddingRight: 10 }}
          />
        </View>
        {/* Acciones Rápidas */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={quickActions}
            renderItem={renderQuickActionItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.quickActionsList}
          />
        </View>
        {/* Notificación de Test Mejorada */}
        <TouchableOpacity style={styles.pendingTestCard}>
          <View style={styles.pendingTestContent}>
            <View style={styles.pendingTestIcon}>
              <Ionicons name="notifications-outline" size={28} color="#05abc4" />
            </View>
            <View style={styles.pendingTestInfo}>
              <Text style={styles.pendingTestTitle}>Espera notificaciones de tus resultados</Text>
              <Text style={styles.pendingTestDescription}>
                "La paciencia es clave: tus resultados llegarán pronto. ¡Confía en tu proceso y sigue avanzando!"
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={28} color="#05abc4" />
        </TouchableOpacity>
        {/* Tip del Día */}
        {renderTipCard()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerCustom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 44 : 24,
    paddingBottom: 24,
    backgroundColor: '#05abc4',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 10,
  },
  greetingCustom: {
    fontSize: 16,
    color: '#e6f7fa',
    fontFamily: fonts.regular,
  },
  userNameCustom: {
    fontSize: 22,
    color: '#fff',
    fontFamily: fonts.semiBold,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  menuButton: {
    marginRight: 12,
  },
  // --- CARD DE ESTRÉS HOY ---
  stressCard: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 25,
    borderRadius: 22,
    padding: 24,
    flexDirection: 'column',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  stressTitle: {
    color: 'white',
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 10,
    letterSpacing: 1,
  },
  stressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'flex-start',
  },
  stressValue: {
    color: 'white',
    fontSize: 64,
    fontFamily: 'Poppins-Bold',
    marginRight: 18,
    lineHeight: 70,
  },
  stressEmojiContainer: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 18,
    padding: 10,
    marginLeft: 10,
  },
  stressEmoji: {
    fontSize: 54,
    color: 'white',
  },
  // --- FIN CARD ESTRÉS HOY ---
  sectionContainer: {
    marginTop: 10,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#333',
    marginBottom: 15,
  },
  quickActionsList: {
    paddingRight: 20,
  },
  quickActionCard: {
    width: 110,
    height: 110,
    borderRadius: 18,
    marginRight: 18,
    padding: 18,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 3,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.22)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActionText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
  },
  pendingTestCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 25,
    padding: 22,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    elevation: 3,
  },
  pendingTestContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  pendingTestIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e8f7ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 18,
  },
  pendingTestInfo: {
    flex: 1,
  },
  pendingTestTitle: {
    fontSize: 17,
    fontFamily: 'Poppins-Medium',
    color: '#333',
  },
  pendingTestDescription: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#666',
  },
  // --- TIP DEL DÍA ---
  tipCard: {
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 30,
    borderRadius: 18,
    padding: 22,
    backgroundColor: '#fbc2eb',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tipIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  tipText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    fontFamily: 'Poppins-Regular',
    textAlign: 'left',
  },
  // Slider
  sliderSection: {
    marginBottom: 18,
  },
  sliderSectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#222',
  },
  sliderSeeAll: {
    fontSize: 14,
    color: '#05abc4',
    fontFamily: 'Poppins-Medium',
  },
  sliderCardContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 22,
    marginRight: 18,
    overflow: 'hidden',
    backgroundColor: '#eee',
    justifyContent: 'flex-end',
  },
  sliderCardImage: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },
  sliderCardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  sliderCardContent: {
    padding: 18,
  },
  sliderCardTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 4,
  },
  sliderCardSubtitle: {
    color: '#e6f7fa',
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    marginBottom: 8,
  },
  sliderCardDots: {
    position: 'absolute',
    right: 18,
    top: 18,
  },
  badgeProximamente: {
    position: 'absolute',
    top: 16,
    right: 18,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.10,
    shadowRadius: 2,
    elevation: 2,
  },
  badgeProximamenteText: {
    color: '#05abc4',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 12,
    letterSpacing: 0.5,
  },
  badgeProximamenteSmall: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.10,
    shadowRadius: 2,
    elevation: 2,
  },
  stressCardRedesigned: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 25,
    borderRadius: 22,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  stressImage: {
    width: 70,
    height: 70,
    borderRadius: 16,
    backgroundColor: '#f5f5f5',
  },
  stressImageLarge: {
    width: 110,
    height: 110,
    borderRadius: 0,
    backgroundColor: 'transparent',
  },
  stressTitleRedesigned: {
    color: '#05abc4',
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 10,
  },
  stressSubtitleRedesigned: {
    color: '#333',
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    marginBottom: 8,
  },
  stressPhraseRedesigned: {
    color: '#888',
    fontSize: 15,
    fontFamily: 'Poppins-Italic',
    fontStyle: 'italic',
  },
  stressTitleDia: {
    color: '#111',
    fontSize: 26,
    fontFamily: 'Poppins-Bold',
    fontWeight: 'bold',
    marginBottom: 10,
  },
});