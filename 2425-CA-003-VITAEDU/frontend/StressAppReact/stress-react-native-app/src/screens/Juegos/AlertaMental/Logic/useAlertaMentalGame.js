import { useState, useEffect, useRef } from 'react';
import { Dimensions, Vibration } from 'react-native'; // Importar Dimensions y Vibration

// Lógica del juego Alerta Mental
const useAlertaMentalGame = () => {
  const [gameState, setGameState] = useState('idle'); // idle, wait, present, reaction, too_soon, result
  const [reactionTimes, setReactionTimes] = useState([]);
  const [bestReactions, setBestReactions] = useState([]); // Nuevo estado para mejores reacciones
  const [startTime, setStartTime] = useState(null);
  const [timeoutId, setTimeoutId] = useState(null);
  const [shapePosition, setShapePosition] = useState({ x: 0, y: 0 }); // Estado para la posición de la figura

  const { width, height } = Dimensions.get('window'); // Obtener dimensiones de la ventana
  const shapeSize = 120; // Aumentado de 80 a 120 para hacer el botón más grande

  const minWaitTime = 1000; // Mínimo tiempo de espera antes de mostrar la figura (ms)
  const maxWaitTime = 4000; // Máximo tiempo de espera antes de mostrar la figura (ms)
  const trials = 5; // Número de intentos

  useEffect(() => {
    // Limpiar timeouts si el componente se desmonta
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [timeoutId]);

  const startGame = () => {
    setGameState('wait');
    setReactionTimes([]); // Reiniciar tiempos de reacción
    const randomDelay = Math.random() * (maxWaitTime - minWaitTime) + minWaitTime;

    const id = setTimeout(() => {
      // Calcular posición aleatoria dentro de los límites de la pantalla
      const randomX = Math.random() * (width - shapeSize);
      const randomY = Math.random() * (height - shapeSize - 100); // Restar espacio para el header/mensajes
      setShapePosition({ x: randomX, y: randomY });

      setGameState('present');
      setStartTime(Date.now()); // Iniciar contador al mostrar la figura
    }, randomDelay);
    setTimeoutId(id);
  };

  const handleShapePress = () => {
    if (gameState === 'present') {
      // Vibración más fuerte y más larga
      Vibration.vibrate([0, 100, 50, 100]);

      const reactionTime = Date.now() - startTime;
      setReactionTimes(prevTimes => [...prevTimes, reactionTime]);
      console.log(`Tiempo de reacción: ${reactionTime} ms`);

      if (reactionTimes.length + 1 >= trials) {
        // Último intento, calcular resultado final
        const finalReactionTimes = [...reactionTimes, reactionTime];
        const totalTime = finalReactionTimes.reduce((sum, time) => sum + time, 0);
        const average = totalTime / trials;
        console.log(`Tiempos de reacción: ${finalReactionTimes}`);
        console.log(`Tiempo promedio: ${average.toFixed(2)} ms`);

        // Actualizar mejores reacciones
        const newBestReactions = [...bestReactions, ...finalReactionTimes]
          .sort((a, b) => a - b)
          .slice(0, 5); // Mantener solo las 5 mejores
        setBestReactions(newBestReactions);

        // Mostrar resultado final y calcular nivel de alerta
        const alertness = calculateAlertnessLevel(average);
        console.log(`Nivel de Alerta: ${alertness.interpretation}`);
        setGameState('result'); // Cambiar a estado de resultado
      } else {
        // Aún quedan intentos, pasar al siguiente
        setGameState('wait');
        const randomDelay = Math.random() * (maxWaitTime - minWaitTime) + minWaitTime;

        const id = setTimeout(() => {
           // Calcular nueva posición aleatoria para el siguiente intento
           const randomX = Math.random() * (width - shapeSize);
           const randomY = Math.random() * (height - shapeSize - 100); // Restar espacio para el header/mensajes
           setShapePosition({ x: randomX, y: randomY });

          setGameState('present');
          setStartTime(Date.now());
        }, randomDelay);
        setTimeoutId(id);
      }
    } else if (gameState === 'wait') {
      // Presionó antes de que apareciera la figura
      clearTimeout(timeoutId); // Cancelar el timeout actual
      setGameState('too_soon');
    }
  };

  const calculateAlertnessLevel = (average) => {
    if (average < 250) {
      return { emoji: '😃', color: 'green', interpretation: 'Alta alerta / baja fatiga' };
    } else if (average >= 250 && average < 350) {
      return { emoji: '😐', color: 'orange', interpretation: 'Alerta media / fatiga moderada' };
    } else {
      return { emoji: '😵', color: 'red', interpretation: 'Baja alerta / alta fatiga' };
    }
  };

   const averageReactionTime = reactionTimes.length > 0 
     ? reactionTimes.reduce((sum, time) => sum + time, 0) / reactionTimes.length 
     : 0;

   const alertnessLevel = gameState === 'result' ? calculateAlertnessLevel(averageReactionTime) : {};


  return {
    gameState,
    startGame,
    handleShapePress,
    averageReactionTime,
    alertnessLevel,
    shapePosition, // Devolver la posición de la figura
    bestReactions, // Añadir mejores reacciones al retorno
  };
};

export default useAlertaMentalGame; 