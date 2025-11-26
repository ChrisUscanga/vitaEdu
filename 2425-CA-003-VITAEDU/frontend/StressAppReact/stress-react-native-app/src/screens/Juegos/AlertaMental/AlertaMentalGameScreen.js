import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import useAlertaMentalGame from './Logic/useAlertaMentalGame';
import AlertaMentalView from './View/AlertaMentalView';

const AlertaMentalGameScreen = () => {
  const { 
    gameState, 
    startGame, 
    handleShapePress, 
    averageReactionTime, 
    alertnessLevel, 
    shapePosition,
    bestReactions 
  } = useAlertaMentalGame();

  return (
    <View style={styles.container}>
      <AlertaMentalView
        gameState={gameState}
        onShapePress={handleShapePress}
        onStartPress={startGame}
        averageReactionTime={averageReactionTime}
        alertnessLevel={alertnessLevel}
        shapePosition={shapePosition}
        bestReactions={bestReactions}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default AlertaMentalGameScreen; 