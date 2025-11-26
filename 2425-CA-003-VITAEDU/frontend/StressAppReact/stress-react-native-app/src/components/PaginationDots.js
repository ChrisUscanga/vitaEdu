import React from 'react';
import { View, StyleSheet } from 'react-native';

const PaginationDots = React.memo(({ 
  totalItems, 
  activeIndex, 
  dotStyle, 
  activeDotStyle 
}) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: totalItems }, (_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            dotStyle,
            activeIndex === index && styles.activeDot,
            activeIndex === index && activeDotStyle
          ]}
        />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 6,
  },
  activeDot: {
    backgroundColor: '#05abc4',
    width: 30,
  },
});

export default PaginationDots; 