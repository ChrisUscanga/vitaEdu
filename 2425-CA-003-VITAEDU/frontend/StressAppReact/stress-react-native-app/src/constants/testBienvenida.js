export const testBienvenida = {
  titulo: "Test de Estrés Académico Diario",
  descripcion: "Cada pregunta se responde con cinco opciones. Elige la que describa mejor tu situación durante las últimas dos semanas.",
  info: "Este test te ayuda a identificar tu nivel de estrés académico reciente. Responde con sinceridad para obtener una retroalimentación útil.",
  preguntas: [
    {
      texto: "¿Con qué frecuencia sientes dolor de cabeza después de estudiar o asistir a clases?",
      opciones: [
        { texto: "Nunca", valor: 0 },
        { texto: "Rara vez", valor: 1 },
        { texto: "A veces", valor: 2 },
        { texto: "Casi siempre", valor: 3 },
        { texto: "Siempre", valor: 4 }
      ]
    },
    {
      texto: "¿Qué tan seguido te cuesta dormir por pensar en tareas o exámenes?",
      opciones: [
        { texto: "Nunca", valor: 0 },
        { texto: "Rara vez", valor: 1 },
        { texto: "A veces", valor: 2 },
        { texto: "Casi siempre", valor: 3 },
        { texto: "Siempre", valor: 4 }
      ]
    },
    {
      texto: "¿Con qué frecuencia sientes que el tiempo no te alcanza para cumplir con tus actividades académicas?",
      opciones: [
        { texto: "Nunca", valor: 0 },
        { texto: "Rara vez", valor: 1 },
        { texto: "A veces", valor: 2 },
        { texto: "Casi siempre", valor: 3 },
        { texto: "Siempre", valor: 4 }
      ]
    },
    {
      texto: "Cuando recibes una nueva tarea, ¿qué tan inmediato es tu aumento de ansiedad?",
      opciones: [
        { texto: "Nada", valor: 0 },
        { texto: "Leve", valor: 1 },
        { texto: "Moderado", valor: 2 },
        { texto: "Alto", valor: 3 },
        { texto: "Muy alto", valor: 4 }
      ]
    },
    {
      texto: "¿Cuántas veces te sientes irritable o de mal humor por la carga escolar?",
      opciones: [
        { texto: "Nunca", valor: 0 },
        { texto: "Rara vez", valor: 1 },
        { texto: "A veces", valor: 2 },
        { texto: "Casi siempre", valor: 3 },
        { texto: "Siempre", valor: 4 }
      ]
    },
    {
      texto: "¿Con qué frecuencia postergas tareas importantes porque te abruma empezar?",
      opciones: [
        { texto: "Nunca", valor: 0 },
        { texto: "Rara vez", valor: 1 },
        { texto: "A veces", valor: 2 },
        { texto: "Casi siempre", valor: 3 },
        { texto: "Siempre", valor: 4 }
      ]
    },
    {
      texto: "¿En qué medida sientes presión externa (docentes, familia, compañeros) para obtener calificaciones altas?",
      opciones: [
        { texto: "Nada", valor: 0 },
        { texto: "Leve", valor: 1 },
        { texto: "Moderada", valor: 2 },
        { texto: "Alta", valor: 3 },
        { texto: "Muy alta", valor: 4 }
      ]
    },
    {
      texto: "¿Cuántas veces piensas que podrías fracasar aunque te esfuerces?",
      opciones: [
        { texto: "Nunca", valor: 0 },
        { texto: "Rara vez", valor: 1 },
        { texto: "A veces", valor: 2 },
        { texto: "Casi siempre", valor: 3 },
        { texto: "Siempre", valor: 4 }
      ]
    }
  ],
  interpretacion: [
    { min: 0, max: 8, nivel: "Muy bajo", mensaje: "¡Vas bien! Mantén tus hábitos saludables." },
    { min: 9, max: 16, nivel: "Moderado", mensaje: "Atento: equilibra tiempos de estudio y descanso." },
    { min: 17, max: 24, nivel: "Elevado", mensaje: "Prioriza autocuidado y organiza tus tareas. Considera hablar con un orientador." },
    { min: 25, max: 32, nivel: "Muy elevado", mensaje: "Busca apoyo. Contacta al servicio psicológico de tu universidad. Recuerda que no estás solo/a." }
  ]
}; 