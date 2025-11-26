import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { testBienvenida } from '../../../constants/testBienvenida';
import { testService } from '../../../api/testService';
import { useUser } from '../../../utils/userContext';
import fonts from '../../../constants/fonts';
import { tokenManager } from '../../../utils/tokenManager';
import { API_BASE_URL } from '../../../utils/api';

export default function CuestionarioScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { userData } = useUser();
  // Permite recibir cualquier test, por defecto testBienvenida
  const test = route.params?.test || testBienvenida;
  


  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuestas, setRespuestas] = useState([]);
  const [showInfo, setShowInfo] = useState(false);
  const [showResultado, setShowResultado] = useState(false);
  const [empezoTest, setEmpezoTest] = useState(false);

  const handleSeleccion = (valor) => {
    const nuevasRespuestas = [...respuestas, valor];
    setRespuestas(nuevasRespuestas);
    if (preguntaActual < (test.preguntas?.length || 0) - 1) {
      setPreguntaActual(preguntaActual + 1);
    } else {
      setShowResultado(true);
    }
  };

  const calcularResultado = () => {
    // Usar la lógica del testService para calcular el resultado
    return testService.calcularResultado(respuestas, test);
  };

  const resultado = showResultado ? calcularResultado() : null;

  // Generar log cuando se complete el test
  React.useEffect(() => {
    if (showResultado && resultado) {
      testService.generarLog(test, respuestas, resultado, userData);
    }
  }, [showResultado, resultado]);

  return (
    <View style={styles.container}>
      {/* Header con info */}
      <View style={styles.header}>
        {(!empezoTest || showResultado) ? (
          <Text style={styles.titulo}>{test.titulo}</Text>
        ) : null}
        <TouchableOpacity onPress={() => setShowInfo(true)} style={styles.infoIcon}>
          <Ionicons name="information-circle-outline" size={28} color="#05abc4" />
        </TouchableOpacity>
      </View>
      {/* El título y subtítulo solo van en el centro, no arriba */}

      {/* Modal de información */}
      <Modal visible={showInfo} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>¿Para qué sirve este test?</Text>
            <Text style={styles.modalText}>{test.info || test.descripcion}</Text>
            <TouchableOpacity style={styles.modalBtn} onPress={() => setShowInfo(false)}>
              <Text style={styles.modalBtnText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Pantalla de bienvenida o preguntas/resultados */}
      {!empezoTest && !showResultado ? (
        <View style={styles.bienvenidaBox}>
          <View style={styles.bienvenidaTextBox}>
            <Text style={styles.tituloCentro}>{test.titulo}</Text>
            <Text style={styles.descripcionCentro}>{test.descripcion}</Text>
          </View>
          <TouchableOpacity style={styles.empezarBtn} onPress={() => setEmpezoTest(true)}>
            <Text style={styles.empezarBtnText}>Empezar test</Text>
          </TouchableOpacity>
        </View>
      ) : !showResultado ? (
        <View style={styles.preguntaArea}>
          <Text style={styles.preguntaNum}>Pregunta {preguntaActual + 1} de {test.preguntas?.length || 0}</Text>
          <Text style={styles.preguntaTexto}>{test.preguntas?.[preguntaActual]?.pregunta || test.preguntas?.[preguntaActual]?.texto || 'Pregunta no disponible'}</Text>
          <View style={styles.opcionesBox}>
            {test.preguntas?.[preguntaActual]?.opciones?.map((op, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.opcionBtn}
                activeOpacity={0.85}
                onPress={() => handleSeleccion(op.valor)}
              >
                <Text style={styles.opcionText}>{op.texto}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.resultadoBox}>
          <Text style={styles.resultadoTitulo}>Resultado</Text>
          {/* Barra de progreso tipo donut (simulada con círculo y texto) */}
          <View style={styles.donutBox}>
            <View style={styles.donutFondo}>
              <Text style={styles.donutPorcentaje}>{resultado.porcentaje}%</Text>
            </View>
          </View>
          <Text style={styles.resultadoNivel}>{resultado.nivel}</Text>
          <Text style={styles.resultadoMensaje}>{resultado.mensaje}</Text>
          <TouchableOpacity style={styles.recomendacionesBtn} onPress={() => {/* Aquí puedes navegar a tips */}}>
            <Text style={styles.recomendacionesBtnText}>Ver recomendaciones</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.finalizarBtn} onPress={async () => {
            // Obtener token desde tokenManager
            const token = await tokenManager.getToken();
            if (token) {
              const tokenPreview = token.length > 12 ? token.substring(0, 6) + '...' + token.slice(-6) : token;
              console.log('Token obtenido para POST:', tokenPreview);
            }
            console.log('Intentando registrar test en API...');
            try {
              if (!token) {
                console.log('No hay token, no se puede registrar el test');
              } else {
                // Formatear preguntas y respuestas al formato esperado por la API
                const preguntasFormateadas = test.preguntas.map((preg, idx) => ({
                  pregunta: preg.pregunta || preg.texto,
                  respuesta: preg.opciones?.find(op => op.valor === respuestas[idx])?.texto || respuestas[idx]
                }));
                const body = {
                  estudianteId: userData?.id || userData?.estudianteId,
                  testId: parseInt(test.id, 10),
                  jsonPreguntas: { preguntas: preguntasFormateadas },
                  resultado: resultado.nivel // o el campo que corresponda
                };
                const url = `${API_BASE_URL}/estudiante-tests`;
                const headers = {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${token}`
                };
                console.log('URL del POST:', url);
                console.log('Headers del POST:', headers);
                console.log('Body enviado al POST:', JSON.stringify(body, null, 2));
                const response = await fetch(url, {
                  method: 'POST',
                  headers,
                  body: JSON.stringify(body)
                });
                if (response.ok) {
                  console.log('Registro de test exitoso en la API');
                } else {
                  console.log('Error en la respuesta de la API:', response.status, await response.text());
                }
              }
            } catch (e) {
              console.log('Error registrando test en API:', e);
            }
            navigation.navigate('MenuLateral', { screen: 'MainTabs', params: { screen: 'Test' } });
          }}>
            <Text style={styles.finalizarBtnText}>Finalizar test</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.reiniciarBtn} onPress={() => {
            setPreguntaActual(0);
            setRespuestas([]);
            setShowResultado(false);
            setEmpezoTest(false);
          }}>
            <Text style={styles.reiniciarBtnText}>Volver a empezar</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingHorizontal: 20,
    paddingTop: 36,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
  },
  titulo: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: 22,
    color: '#222',
    textAlign: 'left',
  },
  infoIcon: {
    marginLeft: 8,
  },
  descripcion: {
    fontFamily: fonts.regular,
    fontSize: 15,
    color: '#555',
    marginBottom: 24,
    marginTop: 2,
    textAlign: 'left',
  },
  preguntaArea: {
    marginTop: 18,
    marginBottom: 10,
  },
  preguntaNum: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: '#05abc4',
    marginBottom: 10,
    textAlign: 'center',
  },
  preguntaTexto: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: '#1a202c',
    marginBottom: 28,
    textAlign: 'center',
    lineHeight: 30,
  },
  opcionesBox: {
    gap: 14,
  },
  opcionBtn: {
    backgroundColor: '#e6f7fa',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 8,
    shadowColor: '#05abc4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.13,
    shadowRadius: 8,
    elevation: 3,
  },
  opcionText: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: '#05abc4',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 28,
    width: '85%',
    alignItems: 'center',
  },
  modalTitle: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: '#05abc4',
    marginBottom: 10,
  },
  modalText: {
    fontFamily: fonts.regular,
    fontSize: 15,
    color: '#333',
    marginBottom: 18,
    textAlign: 'center',
  },
  modalBtn: {
    backgroundColor: '#05abc4',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 22,
  },
  modalBtnText: {
    color: '#fff',
    fontFamily: fonts.semiBold,
    fontSize: 15,
  },
  resultadoBox: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingBottom: 60,
  },
  resultadoTitulo: {
    fontFamily: fonts.bold,
    fontSize: 20,
    color: '#05abc4',
    marginBottom: 18,
  },
  donutBox: {
    marginBottom: 18,
  },
  donutFondo: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#e6f7fa',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#05abc4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 4,
  },
  donutPorcentaje: {
    fontFamily: fonts.bold,
    fontSize: 32,
    color: '#05abc4',
  },
  resultadoNivel: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: '#222',
    marginBottom: 8,
  },
  resultadoMensaje: {
    fontFamily: fonts.regular,
    fontSize: 15,
    color: '#555',
    marginBottom: 22,
    textAlign: 'center',
  },
  recomendacionesBtn: {
    backgroundColor: '#05abc4',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 28,
    marginBottom: 12,
  },
  recomendacionesBtnText: {
    color: '#fff',
    fontFamily: fonts.semiBold,
    fontSize: 16,
  },
  finalizarBtn: {
    backgroundColor: '#222',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 28,
    marginBottom: 12,
  },
  finalizarBtnText: {
    color: '#fff',
    fontFamily: fonts.semiBold,
    fontSize: 16,
    textAlign: 'center',
  },
  reiniciarBtn: {
    backgroundColor: '#e6f7fa',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  reiniciarBtnText: {
    color: '#05abc4',
    fontFamily: fonts.medium,
    fontSize: 15,
  },
  bienvenidaBox: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
    marginTop: 80,
  },
  bienvenidaTextBox: {
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 10,
    width: '100%',
  },
  tituloCentro: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: '#222',
    textAlign: 'center',
    marginBottom: 16,
  },
  descripcionCentro: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 0,
    lineHeight: 22,
  },
  empezarBtn: {
    backgroundColor: '#05abc4',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 40,
    marginTop: 20,
    shadowColor: '#05abc4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  empezarBtnText: {
    color: '#fff',
    fontFamily: fonts.bold,
    fontSize: 18,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
}); 