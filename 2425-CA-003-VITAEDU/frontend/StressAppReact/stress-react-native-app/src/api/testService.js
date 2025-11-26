import { API_BASE_URL } from '../utils/api';
import { tokenManager } from '../utils/tokenManager';

export const testService = {
  // Probar conectividad con la API
  async testConnection() {
    try {
      console.log('=== PROBANDO CONECTIVIDAD ===');
      const response = await fetch(`${API_BASE_URL}/users/me`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${await tokenManager.getToken()}`
        }
      });
      console.log('Test de conectividad:', response.status);
      return response.ok;
    } catch (error) {
      console.error('Error en test de conectividad:', error);
      return false;
    }
  },

  // Probar diferentes endpoints de tests
  async testEndpoints() {
    const token = await tokenManager.getToken();
    const endpoints = [
      '/tests',
      '/tests/mi-universidad',
      '/tests/universidad',
      '/test',
      '/evaluaciones',
      '/evaluaciones/mi-universidad'
    ];

    console.log('=== PROBANDO ENDPOINTS DE TESTS ===');
    
    for (const endpoint of endpoints) {
      try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
        console.log(`${endpoint}: ${response.status} ${response.statusText}`);
      } catch (error) {
        console.log(`${endpoint}: ERROR - ${error.message}`);
      }
    }
  },

  // Obtener todos los tests disponibles
  async getTests() {
    try {
      console.log('=== INICIANDO PETICIÓN GET TESTS ===');
      
      const token = await tokenManager.getToken();
      console.log('Token obtenido:', token ? 'Sí' : 'No');
      if (token) {
        console.log('Token (primeros 20 chars):', token.substring(0, 20) + '...');
      }
      
      if (!token) {
        throw new Error('No hay token de autenticación disponible');
      }

      console.log('URL de la petición:', `${API_BASE_URL}/tests`);
      
      // Primero probar si el endpoint existe
      console.log('Probando conectividad con la API...');
      console.log('Headers a enviar:', {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      });

      const response = await fetch(`${API_BASE_URL}/tests`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Respuesta recibida:', {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error en la respuesta:', errorText);
        
        // Silenciosamente usar datos de prueba para cualquier error
        console.log('Error de API, usando datos de prueba...');
        return this.getTestData();
      }

      const data = await response.json();
      console.log('Datos recibidos:', data);
      
      // Transformar los datos de la API al formato esperado por la app
      const transformedData = data.map(test => {
        console.log('Transformando test:', test.titulo);
        console.log('jsonTest:', test.jsonTest);
        console.log('preguntas:', test.jsonTest?.preguntas);
        
        return {
          id: test.idTest.toString(),
          titulo: test.titulo,
          descripcion: test.descripcion,
          icon: this.getIconForTest(test.area),
          gradient: this.getGradientForTest(test.area),
          isNew: true,
          preguntas: test.jsonTest?.preguntas || []
        };
      });
      
      console.log('Datos transformados:', transformedData);
      return transformedData;
    } catch (error) {
      console.error('Error obteniendo tests, usando datos de prueba:', error);
      return this.getTestData();
    }
  },

  // Obtener icono basado en el área del test
  getIconForTest(area) {
    const iconMap = {
      'Psicología': 'brain-outline',
      'Salud': 'fitness-outline',
      'Educación': 'school-outline',
      'default': 'clipboard-outline'
    };
    return iconMap[area] || iconMap.default;
  },

  // Obtener gradiente basado en el área del test
  getGradientForTest(area) {
    const gradientMap = {
      'Psicología': ['#667eea', '#764ba2'],
      'Salud': ['#43e97b', '#38f9d7'],
      'Educación': ['#4facfe', '#00f2fe'],
      'default': ['#667eea', '#764ba2']
    };
    return gradientMap[area] || gradientMap.default;
  },

  // Datos de prueba mientras no esté disponible el endpoint
  getTestData() {
    return [
      {
        id: '1',
        titulo: 'Test de Estrés Académico Diario',
        descripcion: 'Evalúa tu nivel de estrés actual y obtén recomendaciones personalizadas',
        icon: 'brain-outline',
        gradient: ['#667eea', '#764ba2'],
        isNew: true,
        preguntas: [
          {
            texto: '¿Cómo te sientes con tu carga académica actual?',
            opciones: [
              { texto: 'Muy manejable', valor: 1 },
              { texto: 'Algo estresante', valor: 2 },
              { texto: 'Muy estresante', valor: 3 },
              { texto: 'Extremadamente abrumadora', valor: 4 }
            ]
          },
          {
            texto: '¿Con qué frecuencia te sientes ansioso por los exámenes?',
            opciones: [
              { texto: 'Nunca', valor: 1 },
              { texto: 'A veces', valor: 2 },
              { texto: 'Frecuentemente', valor: 3 },
              { texto: 'Siempre', valor: 4 }
            ]
          },
          {
            texto: '¿Cómo afecta el estrés tu sueño?',
            opciones: [
              { texto: 'No me afecta', valor: 1 },
              { texto: 'A veces me cuesta dormir', valor: 2 },
              { texto: 'Frecuentemente tengo problemas', valor: 3 },
              { texto: 'Siempre tengo problemas para dormir', valor: 4 }
            ]
          },
          {
            texto: '¿Qué tan satisfecho estás con tu rendimiento académico?',
            opciones: [
              { texto: 'Muy satisfecho', valor: 1 },
              { texto: 'Algo satisfecho', valor: 2 },
              { texto: 'Poco satisfecho', valor: 3 },
              { texto: 'Muy insatisfecho', valor: 4 }
            ]
          }
        ]
      },
      {
        id: '2',
        titulo: 'Evaluación de Bienestar Mental',
        descripcion: 'Analiza tu estado mental y emocional actual',
        icon: 'heart-outline',
        gradient: ['#f093fb', '#f5576c'],
        isNew: true,
        preguntas: [
          {
            texto: '¿Con qué frecuencia te sientes feliz?',
            opciones: [
              { texto: 'Siempre', valor: 1 },
              { texto: 'Frecuentemente', valor: 2 },
              { texto: 'A veces', valor: 3 },
              { texto: 'Raramente', valor: 4 }
            ]
          },
          {
            texto: '¿Qué tan fácil te resulta concentrarte en tus estudios?',
            opciones: [
              { texto: 'Muy fácil', valor: 1 },
              { texto: 'Algo fácil', valor: 2 },
              { texto: 'Difícil', valor: 3 },
              { texto: 'Muy difícil', valor: 4 }
            ]
          }
        ]
      }
    ];
  },

  // Obtener un test específico por ID con sus preguntas completas
  async getTestById(testId) {
    try {
      console.log('=== OBTENIENDO TEST POR ID ===');
      console.log('Test ID:', testId);
      
      const token = await tokenManager.getToken();
      if (!token) {
        throw new Error('No hay token de autenticación disponible');
      }

      const url = `${API_BASE_URL}/tests/${testId}`;
      console.log('URL de la petición:', url);

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Respuesta recibida:', {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error en la respuesta:', errorText);
        console.log('Error obteniendo test específico, usando datos de prueba...');
        return this.getTestData()[0]; // Retornar el primer test de prueba
      }

      const data = await response.json();
      console.log('Test obtenido por ID:', data);
      
      // Transformar los datos al formato esperado por la app
      const transformedTest = {
        id: data.idTest.toString(),
        titulo: data.titulo,
        descripcion: data.descripcion,
        icon: this.getIconForTest(data.area),
        gradient: this.getGradientForTest(data.area),
        isNew: true,
        preguntas: data.jsonTest?.preguntas || []
      };
      
      console.log('Test transformado exitosamente con', transformedTest.preguntas.length, 'preguntas');
      return transformedTest;
    } catch (error) {
      console.error('Error obteniendo test por ID, usando datos de prueba:', error);
      return this.getTestData()[0]; // Retornar el primer test de prueba
    }
  },

  // Calcular resultado del test basado en respuestas 1-4
  calcularResultado(respuestas, test) {
    const total = respuestas.reduce((sum, respuesta) => sum + respuesta, 0);
    const maxPuntos = respuestas.length * 4; // 4 es el máximo por pregunta
    const porcentaje = Math.round((total / maxPuntos) * 100);
    
    // Interpretación basada en porcentaje
    let nivel, mensaje;
    if (porcentaje <= 25) {
      nivel = "Muy bajo";
      mensaje = "¡Vas bien! Mantén tus hábitos saludables.";
    } else if (porcentaje <= 50) {
      nivel = "Moderado";
      mensaje = "Atento: equilibra tiempos de estudio y descanso.";
    } else if (porcentaje <= 75) {
      nivel = "Elevado";
      mensaje = "Prioriza autocuidado y organiza tus tareas. Considera hablar con un orientador.";
    } else {
      nivel = "Muy elevado";
      mensaje = "Busca apoyo. Contacta al servicio psicológico de tu universidad. Recuerda que no estás solo/a.";
    }

    return {
      total,
      porcentaje,
      nivel,
      mensaje,
      maxPuntos
    };
  },

  // Generar log del test completado
  generarLog(test, respuestas, resultado, userData) {
    const log = {
      testId: test.id,
      testNombre: test.titulo,
      fecha: new Date().toISOString(),
      usuario: userData?.nombre || 'Usuario',
      email: userData?.email || 'N/A',
      preguntas: respuestas.map((respuesta, index) => ({
        numero: index + 1,
        respuesta: respuesta
      })),
      resultado: {
        total: resultado.total,
        porcentaje: resultado.porcentaje,
        nivel: resultado.nivel,
        maxPuntos: resultado.maxPuntos
      }
    };

    console.log('=== LOG TEST COMPLETADO ===');
    console.log('Test:', log.testNombre);
    console.log('Usuario:', log.usuario);
    console.log('Fecha:', log.fecha);
    console.log('Preguntas y respuestas:');
    log.preguntas.forEach(p => {
      console.log(`  Pregunta ${p.numero}: ${p.respuesta}`);
    });
    console.log('Resultado total:', log.resultado.total, 'puntos');
    console.log('Porcentaje:', log.resultado.porcentaje + '%');
    console.log('Nivel:', log.resultado.nivel);
    console.log('==========================');

    return log;
  },

  // Obtener tests realizados por el estudiante
  async getTestsRealizados() {
    try {
      const token = await tokenManager.getToken();
      if (!token) throw new Error('No hay token de autenticación disponible');
      const response = await fetch(`${API_BASE_URL}/estudiante-tests/me`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) throw new Error(await response.text());
      return await response.json();
    } catch (error) {
      console.error('Error obteniendo tests realizados:', error);
      return [];
    }
  }
}; 