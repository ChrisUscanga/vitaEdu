import { useState } from 'react';
// import { tuDiaEnLaEscuelaService } from '../../api/tuDiaEnLaEscuelaService'; // Comentado temporalmente
import { tokenManager } from '../../../../utils/tokenManager';

const useTuDiaEnLaEscuelaGame = () => {
  // Definir la secuencia de escenas
  const SCENE_SEQUENCE = ['despertar', 'desayuno', 'camino', 'clases', 'recreo', 'resultado'];

  const [gameState, setGameState] = useState({
    currentScene: 'inicio', // 'inicio', 'mapa', 'loading', 'despertar', 'desayuno', 'camino', 'clases', 'recreo', 'resultado'
    score: 0,
    scores: {},
    currentChallenge: null, // Para saber qué desafío se está jugando
  });

  const startGame = () => {
    setGameState({
      currentScene: 'mapa', // Ir al mapa después de iniciar
      score: 0,
      scores: {},
      currentChallenge: null,
    });
  };

  const startChallenge = (challengeId) => {
    setGameState(prevState => ({
      ...prevState,
      currentScene: 'loading', // Ir a la pantalla de carga
      currentChallenge: challengeId,
    }));

    // Simular tiempo de carga y luego navegar a la escena del desafío
    setTimeout(() => {
      setGameState(prevState => ({
        ...prevState,
        currentScene: challengeId, // Navegar a la escena del desafío
      }));
    }, 1000); // Ajusta el tiempo de carga si es necesario
  };

  const handleAnswer = (scene, points) => {
    setGameState(prevState => {
      const newScores = {
        ...prevState.scores,
        [scene]: points,
      };
      const newScore = prevState.score + points;

      // Encontrar el índice de la escena actual
      const currentIndex = SCENE_SEQUENCE.indexOf(scene);
      // Obtener la siguiente escena
      const nextScene = SCENE_SEQUENCE[currentIndex + 1];

      // Si es la última escena, calcular resultado final
      if (nextScene === 'resultado') {
        const depressionVariable = calculateDepressionVariable(newScore);
        console.log('--- Resultado Final del Juego ---');
        console.log(`Puntaje Total: ${newScore}`);
        console.log(`Puntuaciones por escena: ${JSON.stringify(newScores)}`);
        console.log(`Variable de Depresión: ${depressionVariable}`);
        console.log('---------------------------------');

        return {
          ...prevState,
          score: newScore,
          scores: newScores,
          currentScene: 'resultado',
          depressionVariable: depressionVariable,
          currentChallenge: null,
        };
      }

      // Avanzar a la siguiente escena
      return {
        ...prevState,
        score: newScore,
        scores: newScores,
        currentScene: nextScene,
        currentChallenge: nextScene,
      };
    });
  };

  const calculateDepressionVariable = (totalScore) => {
    if (totalScore >= 5) {
      return 0; // normal
    } else if (totalScore >= 3) {
      return 1; // leve
    } else {
      return 2; // moderado-alto
    }
  };

  const resetGame = () => {
    setGameState({
      currentScene: 'inicio',
      score: 0,
      scores: {},
      depressionVariable: null,
    });
  };

  const saveResult = async () => {
    try {
      const userData = await tokenManager.getUserData();
      if (!userData || !userData.id) {
        console.error('Error: No se pudo obtener el ID del estudiante para guardar el resultado.');
        // Aquí podrías mostrar un mensaje al usuario
        return;
      }

      const resultData = {
        user_id: userData.id,
        score_despertar: gameState.scores.despertar || 0,
        score_desayuno: gameState.scores.desayuno || 0,
        score_camino: gameState.scores.camino || 0,
        score_clases: gameState.scores.clases || 0,
        score_recreo: gameState.scores.recreo || 0,
        total_score: gameState.score,
        estado_emocional: gameState.score >= 5 ? 'saludable' : (gameState.score >= 3 ? 'baja energia' : 'depresion leve'),
        variable_depresion: gameState.depressionVariable,
        datetime_played: new Date().toISOString(),
      };

      console.log('--- Datos preparados para guardar (API deshabilitada) ---');
      console.log(JSON.stringify(resultData, null, 2));
      console.log('--------------------------------------------------------');
      // await tuDiaEnLaEscuelaService.saveGameResult(resultData); // Llamada a la API comentada
      console.log('Simulación de guardado completada. Verifica el log.');
      // Aquí podrías mostrar un mensaje de éxito al usuario
    } catch (error) {
      console.error('Error al preparar datos para guardar:', error);
      // Aquí podrías mostrar un mensaje de error al usuario
    }
  };

  const viewTips = () => {
    // Lógica para mostrar los consejos. Podría navegar a otra pantalla o mostrar un modal.
    console.log('Mostrar consejos...');
    // Ejemplo: navigation.navigate('TipsScreen');
  };

  return {
    gameState,
    startGame,
    handleAnswer,
    resetGame,
    saveResult,
    viewTips,
    startChallenge, // Exportar la nueva función
  };
};

export default useTuDiaEnLaEscuelaGame; 