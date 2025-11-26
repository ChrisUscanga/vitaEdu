import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import testAlgoritmoData from './logicaAlgoritmo';
import axios from 'axios';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import api, { getUserInfo } from '../../../../utils/api';
import { useUser } from '../../../../utils/userContext';
import { tokenManager } from '../../../../utils/tokenManager';

export default function TestsAlgoritmo() {
  const navigation = useNavigation();
  const { userData } = useUser();
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showInfo, setShowInfo] = useState(false);
  const [infoText, setInfoText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [finished, setFinished] = useState(false);

  const preguntas = testAlgoritmoData.preguntas;

  const handleStart = () => {
    setStarted(true);
    setCurrent(0);
    setAnswers({});
    setResult(null);
    setFinished(false);
  };

  const handleSelect = async (variable, valor) => {
    const newAnswers = { ...answers, [variable]: valor };
    setAnswers(newAnswers);
    if (current < preguntas.length - 1) {
      setCurrent(current + 1);
    } else {
      setLoading(true);
      try {
        // 1. POST a la API de predicción externa
        const response = await axios.post('https://ml-api-kjll.onrender.com/predecir_estres', newAnswers, {
          headers: { 'Content-Type': 'application/json' },
        });
        setResult(response.data);
        console.log('Respuesta del backend ML:', response.data);

        // 2. Obtener el token y el id del usuario desde el contexto
        let estudianteId = 0;
        if (userData) {
          estudianteId = userData.id || userData.estudianteId || 0;
        }
        const token = await tokenManager.getToken();
        console.log('Token obtenido:', token);
        console.log('ID del estudiante obtenido del contexto:', estudianteId);

        // 3. Preparar el body para la API interna
        const now = new Date();
        const fecha = now.toISOString(); // Incluye fecha y hora
        const body = {
          estudianteId,
          fecha,
          nivelEstres: response.data.nivel_estres,
          prediccionBinaria: response.data.prediccion_binaria ?? response.data.prediccionBinaria ?? 0,
          probabilidadEstresAlto: response.data.probabilidad_estres_alto ?? response.data.probabilidadEstresAlto ?? 0,
          headache: newAnswers.headache,
          bullying: newAnswers.bullying,
          futureCareerConcerns: newAnswers.future_career_concerns,
          extracurricularActivities: newAnswers.extracurricular_activities,
        };
        console.log('Body a enviar a la API interna:', body);

        // 4. POST a la API interna
        try {
          const resInterna = await api.post('/resultados', body);
          console.log('Respuesta de la API interna:', resInterna.data);
        } catch (err) {
          console.error('Error al enviar a la API interna:', err.response?.data || err.message);
        }

        // 5. Hacer GET a /resultados/me para obtener el resultado más reciente
        try {
          const resGet = await api.get('/resultados/me');
          console.log('Resultado más reciente tras finalizar test:', resGet.data);
        } catch (err) {
          console.error('Error al obtener el resultado más reciente tras finalizar test:', err.response?.data || err.message);
        }
      } catch (error) {
        setResult({ error: 'Error al conectar con el servidor.' });
        console.error('Error al conectar con el servidor ML:', error);
      }
      setLoading(false);
      setFinished(true);
      setStarted(false);
    }
  };

  const handleShowInfo = (info) => {
    setInfoText(info);
    setShowInfo(true);
  };

  const handleReset = () => {
    // Redirige a la pantalla anterior
    navigation.goBack();
  };

  if (!started && !finished) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>{testAlgoritmoData.titulo}</Text>
        <Text style={styles.descripcion}>{testAlgoritmoData.descripcion}</Text>
        <TouchableOpacity style={styles.botonIniciar} onPress={handleStart}>
          <Ionicons name="play" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.botonIniciarTexto}>Iniciar test</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Procesando tus respuestas...</Text>
      </View>
    );
  }

  if (finished) {
    // Visualización amigable para nivel bajo y alto
    let icono = null;
    let mensaje = '';
    let colorMensaje = '#4BB543';
    if (result && result.nivel_estres === 'Bajo') {
      icono = (
        <MaterialIcons name="mood" size={60} color="#4BB543" style={{ marginBottom: 12 }} />
      );
      mensaje = 'Tu nivel de estrés es bajo. Esto indica que probablemente en estos momentos no estés en estrés, pero aun así no te confíes y sigue trabajando en ti mismo.';
      colorMensaje = '#4BB543';
    } else if (result && result.nivel_estres === 'Alto') {
      icono = (
        <MaterialIcons name="warning" size={60} color="#FFA726" style={{ marginBottom: 12 }} />
      );
      mensaje = 'Tienes una probabilidad muy alta de estar en estrés académico. Comunícate con el departamento de psicología de tu universidad o espera recomendaciones de los especialistas. Aun así, realiza técnicas de recuperación o intenta bajar el nivel de carga que tienes hoy. Y recuerda: no estás solo, VitaEdu está para apoyarte.';
      colorMensaje = '#FFA726';
    }
    // Puedes agregar más condiciones para otros niveles si lo deseas
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>¡Test finalizado!</Text>
        {icono}
        <Text style={styles.resultadoNivel}>{result && result.nivel_estres ? `Nivel de estrés: ${result.nivel_estres}` : ''}</Text>
        <Text style={styles.resultadoProb}>{result && result.probabilidad_estres_alto !== undefined ? `Probabilidad de estrés alto: ${(result.probabilidad_estres_alto * 100).toFixed(1)}%` : ''}</Text>
        <Text style={[styles.mensajeMotivacional, { color: colorMensaje }]}>{mensaje}</Text>
        <View style={{ flexDirection: 'row', marginTop: 24 }}>
          <TouchableOpacity style={styles.botonReiniciar} onPress={handleStart}>
            <Text style={styles.botonReiniciarTexto}>Reiniciar prueba</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botonFinalizar} onPress={handleReset}>
            <Text style={styles.botonFinalizarTexto}>Finalizar prueba</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const pregunta = preguntas[current];

  return (
    <View style={styles.container}>
      <View style={styles.preguntaHeader}>
        <Text style={styles.enunciado}>{pregunta.enunciado}</Text>
        <TouchableOpacity onPress={() => handleShowInfo(pregunta.infoVariableTest)}>
          <Ionicons name="information-circle-outline" size={22} color="#05abc4" style={{ marginLeft: 8 }} />
        </TouchableOpacity>
      </View>
      <View style={styles.opcionesContainer}>
        {pregunta.opciones.map((op, idx) => (
          <TouchableOpacity
            key={idx}
            style={styles.opcion}
            onPress={() => handleSelect(pregunta.variable, op.valor)}
          >
            <Text style={styles.opcionTexto}>{op.texto}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Modal
        visible={showInfo}
        transparent
        animationType="fade"
        onRequestClose={() => setShowInfo(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Información</Text>
            <Text style={styles.modalText}>{infoText}</Text>
            <TouchableOpacity style={styles.modalClose} onPress={() => setShowInfo(false)}>
              <Text style={styles.modalCloseText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
    color: '#05abc4',
    textAlign: 'center',
    marginBottom: 12,
  },
  descripcion: {
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    marginBottom: 24,
  },
  botonIniciar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#05abc4',
    borderRadius: 22,
    paddingVertical: 10,
    paddingHorizontal: 24,
    marginTop: 10,
  },
  botonIniciarTexto: {
    fontFamily: 'Poppins-Bold',
    fontSize: 16,
    color: '#fff',
  },
  preguntaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  enunciado: {
    fontFamily: 'Poppins-Medium',
    fontSize: 18,
    color: '#222',
    textAlign: 'center',
    flex: 1,
  },
  opcionesContainer: {
    width: '100%',
    marginTop: 8,
  },
  opcion: {
    backgroundColor: '#f0f8fa',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginBottom: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#05abc4',
  },
  opcionTexto: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#05abc4',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '85%',
    alignItems: 'center',
  },
  modalTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    color: '#05abc4',
    marginBottom: 8,
  },
  modalText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    color: '#333',
    marginBottom: 18,
    textAlign: 'center',
  },
  modalClose: {
    backgroundColor: '#05abc4',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 24,
  },
  modalCloseText: {
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
    color: '#fff',
  },
  resultadoBox: {
    backgroundColor: '#f0f8fa',
    borderRadius: 12,
    padding: 18,
    marginTop: 12,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#05abc4',
  },
  resultadoTexto: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: '#05abc4',
    textAlign: 'center',
  },
  botonReiniciar: {
    backgroundColor: '#05abc4',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginRight: 10,
  },
  botonReiniciarTexto: {
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
    color: '#fff',
  },
  botonFinalizar: {
    backgroundColor: '#aaa',
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  botonFinalizarTexto: {
    fontFamily: 'Poppins-Bold',
    fontSize: 15,
    color: '#fff',
  },
  resultadoNivel: {
    fontFamily: 'Poppins-Bold',
    fontSize: 20,
    color: '#05abc4',
    textAlign: 'center',
    marginBottom: 6,
  },
  resultadoProb: {
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    marginBottom: 10,
  },
  mensajeMotivacional: {
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 8,
  },
}); 