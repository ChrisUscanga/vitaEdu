import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import GraphInfoModal from '../../../../components/Modal/GraphInfoModal';
import fonts from '../../../../constants/fonts';
import { useNavigation } from '@react-navigation/native';
import { useLayoutEffect, useEffect } from 'react';
import api from '../../../../utils/api';
import { useUser } from '../../../../utils/userContext';
import { tokenManager } from '../../../../utils/tokenManager';

const FACTORS = [
  {
    key: 'headache',
    label: 'Dolor de cabeza',
    color: '#6C63FF',
    bgColor: '#E6E4FA',
    value: 75,
    info: `¿Por qué la medimos?\nLos dolores de cabeza pueden ser una señal temprana de que tu cuerpo está bajo mucho estrés o presión. Muchas veces, se presentan cuando tienes demasiadas cosas en mente o te exiges mucho.\n\n¿Por qué es importante?\nIgnorar estos síntomas puede hacer que tu bienestar general empeore, así que ¡escucha a tu cuerpo!\n\nRecomendación:\nSi los dolores de cabeza son frecuentes, es una buena idea buscar apoyo. Recuerda: No estás solo. Acércate al departamento de psicología de tu universidad y recuerda que VitaEdu está para apoyarte en este proceso.`
  },
  {
    key: 'bullying',
    label: 'Bullying',
    color: '#3ED6B5',
    bgColor: '#D6F5ED',
    value: 60,
    info: `¿Por qué la medimos?\nVivir experiencias de acoso o bullying, aunque parezcan pequeñas, afecta mucho más de lo que imaginas. El estrés generado puede influir en tus emociones, tu salud y tu desempeño.\n\n¿Por qué es importante?\nNo tienes que enfrentar estas situaciones en silencio. Hablarlo es un paso valiente y clave para superarlo.\n\nRecomendación:\nSi te sientes incómodo por el trato de alguien, busca ayuda con profesionales. VitaEdu y el departamento de psicología están para escucharte y apoyarte.`
  },
  {
    key: 'future_career_concerns',
    label: 'Preocupaciones por tu futuro profesional',
    color: '#A259FF',
    bgColor: '#F0E6FA',
    value: 40,
    info: `¿Por qué la medimos?\nEs normal preocuparte por tu carrera, pero cuando estas dudas te abruman, pueden convertirse en una gran fuente de estrés.\n\n¿Por qué es importante?\nPlanear tu futuro es positivo, pero si te bloquea o te impide disfrutar el presente, es momento de pedir ayuda.\n\nRecomendación:\nNo cargues solo con esas dudas. ¡Hablar con un orientador o psicólogo puede ayudarte a encontrar claridad! VitaEdu está contigo en cada paso.`
  },
  {
    key: 'extracurricular_activities',
    label: 'Actividades extracurriculares',
    color: '#FFB84C',
    bgColor: '#FFF5E1',
    value: 55,
    info: `¿Por qué la medimos?\nLas actividades fuera de clase pueden ser increíbles para tu desarrollo, pero, si te sobrecargas, también pueden convertirse en una fuente de estrés.\n\n¿Por qué es importante?\nBalancear tus tiempos es esencial. Recuerda: tu salud y bienestar siempre van primero.\n\nRecomendación:\nSi sientes que ya no puedes más, habla con alguien. Organiza tu tiempo y busca apoyo si lo necesitas. VitaEdu siempre está para apoyarte.`
  },
  {
    key: 'family_issues',
    label: 'Preocupación por el exceso de estrés',
    color: '#FF6B6B',
    bgColor: '#FFE6E6',
    value: 30,
    info: `¿Por qué la medimos?\nReconocer que algo no está bien es el primer paso para mejorar. Saber cuándo el estrés está presente ayuda a tomar acciones antes de que se vuelva un problema mayor.\n\n¿Por qué es importante?\nEl estrés sostenido afecta tu salud física y emocional, así que no lo normalices ni lo ignores.\n\nRecomendación:\nSi notas que el estrés te supera, acércate a los servicios de apoyo psicológico de tu universidad. Recuerda: No estás solo, VitaEdu está contigo.`
  },
];

const BASE_SIZE = 240;
const STROKE_WIDTH = 34; // Más gordita
const GAP_DEGREES = 3; // Separación entre segmentos

const GENERAL_GRAPH_INFO = `¡Recuerda! Si alguna de estas áreas muestra niveles elevados, busca apoyo. No tienes que pasar por esto solo(a). VitaEdu y tu universidad están para acompañarte y escucharte.`;

const SUBTITLE = 'Visualiza los factores que más influyen en tu estrés académico.';

const GRAPH_CARD_SIZE = BASE_SIZE + 36;

// Utilidad para convertir grados a radianes
function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

// Utilidad para crear un segmento de arco
function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = {
    x: cx + r * Math.cos(degToRad(startAngle)),
    y: cy + r * Math.sin(degToRad(startAngle)),
  };
  const end = {
    x: cx + r * Math.cos(degToRad(endAngle)),
    y: cy + r * Math.sin(degToRad(endAngle)),
  };
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    `M ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`,
  ].join(' ');
}

// Utilidad para formatear fecha y hora en español
function formatFechaHora(fechaStr) {
  if (!fechaStr) return '';
  const fecha = new Date(fechaStr);
  const opcionesFecha = { day: '2-digit', month: 'long', year: 'numeric' };
  const fechaFormateada = fecha.toLocaleDateString('es-MX', opcionesFecha);
  const hora = fecha.getHours().toString().padStart(2, '0');
  const minutos = fecha.getMinutes().toString().padStart(2, '0');
  return `${fechaFormateada}, ${hora}:${minutos}`;
}

export default function GraficasScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalInfo, setModalInfo] = useState({ title: '', description: '' });
  const [modalGeneralVisible, setModalGeneralVisible] = useState(false);
  const [modalInfoSection, setModalInfoSection] = useState(false);
  const navigation = useNavigation();
  const { userData } = useUser();
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  useEffect(() => {
    const fetchResultado = async () => {
      setLoading(true);
      try {
        const token = await tokenManager.getToken();
        // console.log('Token obtenido para GET /resultados/me:', token);
        const res = await api.get('/resultados/me');
        let data = res.data;
        // Si es array, buscar el de fecha más reciente
        if (Array.isArray(data) && data.length > 0) {
          data = data.reduce((a, b) => {
            const fechaA = new Date(a.fecha);
            const fechaB = new Date(b.fecha);
            return fechaA > fechaB ? a : b;
          });
        }
        setResultado(data);
        // console.log('Resultado más reciente seleccionado:', data);
      } catch (err) {
        // console.error('Error al obtener el resultado:', err);
        setResultado(null);
      } finally {
        setLoading(false);
      }
    };
    fetchResultado();

    // Listener para actualizar al volver a la pantalla
    const unsubscribe = navigation.addListener('focus', () => {
      fetchResultado();
    });
    return unsubscribe;
  }, [navigation]);

  // Si no hay resultado, muestra mensaje
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 18, color: '#05abc4' }}>Cargando resultado...</Text>
      </View>
    );
  }
  if (!resultado) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 18, color: '#FF6B6B' }}>No se encontró resultado de test.</Text>
      </View>
    );
  }

  // Variables y porcentajes
  let FACTORS = [
    {
      key: 'headache',
      label: 'Dolor de cabeza',
      color: '#6C63FF',
      bgColor: '#E6E4FA',
      value: resultado.headache ? (resultado.headache / 5) * 100 : 0,
    },
    {
      key: 'bullying',
      label: 'Bullying',
      color: '#3ED6B5',
      bgColor: '#D6F5ED',
      value: resultado.bullying ? (resultado.bullying / 5) * 100 : 0,
    },
    {
      key: 'future_career_concerns',
      label: 'Preocupaciones por tu futuro profesional',
      color: '#A259FF',
      bgColor: '#F0E6FA',
      value: resultado.futureCareerConcerns ? (resultado.futureCareerConcerns / 5) * 100 : 0,
    },
    {
      key: 'extracurricular_activities',
      label: 'Actividades extracurriculares',
      color: '#FFB84C',
      bgColor: '#FFF5E1',
      value: resultado.extracurricularActivities ? (resultado.extracurricularActivities / 5) * 100 : 0,
    },
  ];
  // Ordenar de mayor a menor porcentaje para que el mayor quede "abajo"
  FACTORS = FACTORS.sort((a, b) => b.value - a.value);

  // Fecha y hora formateada
  const fecha = resultado.fecha ? formatFechaHora(resultado.fecha) : '';
  const nivelEstres = resultado.nivelEstres || resultado.nivel_estres || '';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} contentContainerStyle={{ alignItems: 'center', paddingBottom: 40, paddingTop: 0 }}>
      {/* Subtítulo debajo del header nativo */}
      <View style={styles.subtitleRowReal}>
        <Text style={styles.subtitleUXReal}>En esta sección podrás saber si tienes o no estrés.</Text>
        <TouchableOpacity style={styles.infoIconReal} onPress={() => setModalInfoSection(true)}>
          <Ionicons name="information-circle-outline" size={22} color="#05abc4" />
        </TouchableOpacity>
      </View>
      <View style={styles.graphCard}>
        <View style={styles.chartContainer}>
          <Svg width={BASE_SIZE} height={BASE_SIZE}>
            {/* Fondo gris claro */}
            <Circle
              cx={BASE_SIZE / 2}
              cy={BASE_SIZE / 2}
              r={(BASE_SIZE - STROKE_WIDTH) / 2}
              stroke="#e6e6e6"
              strokeWidth={STROKE_WIDTH}
              fill="none"
            />
            {/* Segmentos de colores: lógica especial para 100% (50% del círculo) y siempre mostrar los 4 colores */}
            {(() => {
              // 1. Detectar variables al 100%
              const factores100 = FACTORS.filter(f => Math.round(f.value) === 100);
              const factoresMenos100 = FACTORS.filter(f => Math.round(f.value) < 100);
              let segmentos = [];
              if (factores100.length > 0) {
                // Si hay uno o más al 100%
                const anglePor100 = 180 / factores100.length; // Cada uno al 100% recibe 50% si hay uno, o 50%/n si hay varios
                // 1. Segmentos para los de 100%
                factores100.forEach(factor => {
                  segmentos.push({
                    ...factor,
                    angle: anglePor100
                  });
                });
                // 2. El otro 50% se reparte entre los demás según su porcentaje relativo
                const sumaMenos100 = factoresMenos100.reduce((acc, f) => acc + f.value, 0);
                factoresMenos100.forEach(factor => {
                  const angle = sumaMenos100 > 0 ? (factor.value / sumaMenos100) * 180 : 0;
                  segmentos.push({
                    ...factor,
                    angle
                  });
                });
              } else {
                // Si ninguno está al 100%, repartir normalmente
                FACTORS.forEach(factor => {
                  const angle = (factor.value / 100) * 360;
                  segmentos.push({
                    ...factor,
                    angle
                  });
                });
              }
              // 3. Dibujar segmentos
              let startAngle = -90;
              const paths = [];
              segmentos.forEach(factor => {
                if (factor.angle > 0) {
                  const endAngle = startAngle + factor.angle;
                  const path = describeArc(
                    BASE_SIZE / 2,
                    BASE_SIZE / 2,
                    (BASE_SIZE - STROKE_WIDTH) / 2,
                    startAngle,
                    endAngle
                  );
                  paths.push(
                    <Path
                      key={factor.key}
                      d={path}
                      stroke={factor.color}
                      strokeWidth={STROKE_WIDTH}
                      fill="none"
                      strokeLinecap="round"
                    />
                  );
                  startAngle = endAngle;
                }
              });
              return paths;
            })()}
          </Svg>
         {/* Icono y texto en el centro según nivel de estrés */}
         <View style={styles.centerAlertContainer} pointerEvents="none">
           {nivelEstres.toLowerCase() === 'bajo' ? (
             <Ionicons name="happy-outline" size={48} color="#4BB543" style={{ marginBottom: 2 }} />
           ) : (
             <Ionicons name="alert-circle-outline" size={48} color="#FF6B6B" style={{ marginBottom: 2 }} />
           )}
           <Text style={styles.centerAlertText}>{nivelEstres ? `Estrés ${nivelEstres.toLowerCase()}` : 'Estrés'}</Text>
           <Text style={styles.centerAlertDate}>{fecha}</Text>
         </View>
        </View>
      </View>
      {/* Texto y botón debajo de la gráfica */}
      <View style={styles.stressSectionContainer}>
        <Text style={styles.stressTitle}>¿Tienes estrés?</Text>
        <TouchableOpacity style={styles.stressButton} onPress={() => navigation.navigate('TestsAlgoritmo')}>
          <Ionicons name="flask-outline" size={22} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.stressButtonText}>Generar prueba</Text>
        </TouchableOpacity>
      </View>
      {/* Detalles de actividad tipo Activity Details */}
      <View style={styles.activityDetailsContainer}>
        <Text style={styles.activityTitle}>Detalles de tu día</Text>
        {FACTORS.map((factor, idx) => (
          <View key={factor.key} style={styles.activityRow}>
            <View style={styles.activityLabelContainer}>
              <Text style={[styles.activityLabel, { color: factor.color }]}>{factor.label}</Text>
              <Text style={styles.activityValue}>{Math.round(factor.value)}%</Text>
            </View>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: `${factor.value}%`, backgroundColor: factor.color }]} />
            </View>
          </View>
        ))}
      </View>
      <GraphInfoModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title={modalInfo.title}
        description={modalInfo.description}
      />
      <GraphInfoModal
        visible={modalGeneralVisible}
        onClose={() => setModalGeneralVisible(false)}
        title="¿Cómo leer esta gráfica?"
        description={GENERAL_GRAPH_INFO}
      />
      <GraphInfoModal
        visible={modalInfoSection}
        onClose={() => setModalInfoSection(false)}
        title="¿Cómo funciona esta sección?"
        description={"En esta sección podrás generar, mediante una prueba, si padeces estrés o no."}
      />
      {/* Espacio extra al final */}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    marginTop: 8,
  },
  infoIcon: {
    marginLeft: 8,
    marginTop: 2,
  },
  title: {
    fontSize: 22,
    fontFamily: fonts.bold,
    color: '#222',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: '#7a7a7a',
    textAlign: 'center',
    marginBottom: 12,
    marginTop: 2,
    marginHorizontal: 18,
  },
  graphCard: {
    backgroundColor: '#fff',
    width: GRAPH_CARD_SIZE,
    height: GRAPH_CARD_SIZE,
    borderRadius: GRAPH_CARD_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 16,
    elevation: 6,
  },
  chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridContainer: {
    width: '90%',
    marginTop: 10,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  fullRow: {
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderLeftWidth: 5,
    marginHorizontal: 6,
    paddingVertical: 18,
    paddingHorizontal: 14,
    alignItems: 'flex-start',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    minWidth: 90,
    flex: 1,
  },
  fullCard: {
    flex: 1,
    marginHorizontal: 0,
    minWidth: '100%',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  cardLabel: {
    fontSize: 16,
    fontFamily: fonts.bold,
    marginBottom: 0,
    flex: 1,
  },
  cardValue: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: '#222',
    marginTop: 2,
  },
  percentSymbol: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: '#888',
    marginLeft: 2,
  },
  headerUX: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    marginBottom: 18,
    paddingHorizontal: 10,
  },
  titleUX: {
    fontFamily: 'Poppins-Bold',
    fontSize: 26,
    color: '#05abc4',
    textAlign: 'center',
    marginBottom: 4,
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
  centerTextContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: BASE_SIZE,
    height: BASE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  centerTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 22,
    color: '#222',
    textAlign: 'center',
    marginBottom: 0,
    lineHeight: 28,
    letterSpacing: 0.2,
  },
  centerTime: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: '#05abc4',
    textAlign: 'center',
    marginBottom: 0,
    lineHeight: 32,
    letterSpacing: 0.2,
  },
  centerDate: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
    marginTop: 2,
  },
  activityDetailsContainer: {
    width: '90%',
    marginTop: 18,
    paddingHorizontal: 4,
    paddingVertical: 0,
  },
  activityTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    color: '#05abc4',
    marginBottom: 12,
    textAlign: 'left',
  },
  activityRow: {
    marginBottom: 18,
  },
  activityLabelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  activityLabel: {
    fontFamily: 'Poppins-Medium',
    fontSize: 15,
    flex: 1,
  },
  activityValue: {
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
    color: '#222',
    marginLeft: 8,
  },
  progressBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 8,
    borderRadius: 6,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    marginBottom: 0,
  },
  stressSectionContainer: {
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
  },
  stressTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 22,
    color: '#222',
    marginBottom: 14,
    textAlign: 'center',
  },
  stressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#05abc4',
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 24,
    marginTop: 2,
    elevation: 2,
    shadowColor: '#05abc4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  stressButtonText: {
    fontFamily: 'Poppins-Bold',
    fontSize: 16,
    color: '#fff',
    marginLeft: 2,
  },
  // Nuevos estilos para el subtítulo real y el centro de la gráfica
  subtitleRowReal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '90%',
    marginTop: 10,
    marginBottom: 0,
  },
  subtitleUXReal: {
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    color: '#888',
    textAlign: 'left',
    flex: 1,
  },
  infoIconReal: {
    marginLeft: 8,
    marginTop: 2,
  },
  centerAlertContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: BASE_SIZE,
    height: BASE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  centerAlertText: {
    fontFamily: 'Poppins-Bold',
    fontSize: 20,
    color: '#222',
    textAlign: 'center',
    marginBottom: 2,
    lineHeight: 26,
  },
  centerAlertDate: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
    marginTop: 2,
  },
});
