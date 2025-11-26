// Archivo de lógica y datos del test de algoritmo

const testAlgoritmoData = {
  "titulo": "Descubre si tienes Estrés",
  "descripcion": "Contesta cada pregunta seleccionando la opción (1-5) que mejor describa tu situación ACTUAL. No existen respuestas correctas o incorrectas.",
  "preguntas": [
    {
      "variable": "headache",
      "enunciado": "Durante las ÚLTIMAS CUATRO SEMANAS, ¿con qué frecuencia tuviste dolor de cabeza que interfirió en tus actividades diarias (clases, estudio, ocio)?",
      "opciones": [
        { "valor": 5, "texto": "Casi siempre / todos los días" },
        { "valor": 3, "texto": "A veces (1-2 veces por semana)" },
        { "valor": 1, "texto": "Nunca" },
        { "valor": 2, "texto": "Rara vez (≈ 1 vez al mes)" },
        { "valor": 4, "texto": "Frecuentemente (3-4 veces por semana)" }
      ],
      "infoVariableTest": "Fundamento científico: Headache Impact Test-6 (HIT-6), desarrollado por Kosinski et al. y validado en adolescentes y adultos (Yang et al., 2011, Cephalalgia). Confiabilidad alfa ≥ 0.80 y adecuada validez discriminante. La frecuencia de cefalea es un marcador somático de sobrecarga fisiológica asociada al estrés."
    },
    {
      "variable": "bullying",
      "enunciado": "En el ÚLTIMO MES, ¿con qué frecuencia has sufrido burlas, insultos o exclusión por parte de tus compañeros?",
      "opciones": [
        { "valor": 4, "texto": "Casi semanalmente" },
        { "valor": 2, "texto": "Una o dos veces" },
        { "valor": 5, "texto": "Varias veces por semana" },
        { "valor": 1, "texto": "Nunca" },
        { "valor": 3, "texto": "Varias veces" }
      ],
      "infoVariableTest": "Fundamento científico: Cuestionario Breve de Victimización Escolar por Pares (CBVEP), validado en una muestra nacional mexicana de 18 839 estudiantes de secundaria (α = 0.86; Instituto Nacional de Salud Pública, 2019). La victimización escolar se asocia con elevación del cortisol, trastornos del sueño y mayor estrés crónico."
    },
    {
      "variable": "future_career_concerns",
      "enunciado": "Actualmente, ¿qué tan preocupado(a) te sientes por tu futuro académico o profesional?",
      "opciones": [
        { "valor": 2, "texto": "Poco preocupado(a)" },
        { "valor": 4, "texto": "Muy preocupado(a)" },
        { "valor": 3, "texto": "Moderadamente preocupado(a)" },
        { "valor": 1, "texto": "Nada preocupado(a)" },
        { "valor": 5, "texto": "Extremadamente preocupado(a)" }
      ],
      "infoVariableTest": "Fundamento científico: Subescala académico-laboral de la Escala de Expectativas de Futuro en la Adolescencia (EEFA). Estudios factoriales en 1 125 estudiantes (RMSEA = 0.06; α ≈ 0.80) muestran que la preocupación anticipatoria es un predictor fiable del estrés académico y del riesgo de agotamiento escolar."
    },
    {
      "variable": "extracurricular_activities",
      "enunciado": "En el ÚLTIMO MES, ¿con qué frecuencia participaste en actividades extracurriculares estructuradas (deporte, arte, clubes, voluntariado, etc.)?",
      "opciones": [
        { "valor": 3, "texto": "1-2 veces por semana" },
        { "valor": 5, "texto": "Casi todos los días" },
        { "valor": 2, "texto": "Una vez al mes o menos" },
        { "valor": 4, "texto": "3-4 veces por semana" },
        { "valor": 1, "texto": "Nunca" }
      ],
      "infoVariableTest": "Fundamento científico: Investigaciones longitudinales de Eccles & Barber (1999) y revisión sistemática de Blomfield & Barber (2010). La participación moderada se asocia con mayor compromiso y menor estrés; la ausencia o sobrecarga de actividades puede incrementar la respuesta fisiológica al estrés."
    }
  ]
};

export default testAlgoritmoData; 