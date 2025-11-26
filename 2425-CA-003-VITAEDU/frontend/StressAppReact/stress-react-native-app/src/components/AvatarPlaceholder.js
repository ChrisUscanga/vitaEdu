import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import fonts from '../constants/fonts';

const AvatarPlaceholder = ({ firstName, lastName, size = 64, fontSize = 28, backgroundColor = '#38b2ac', textColor = '#fff' }) => {
  const initials = `${firstName ? firstName.charAt(0).toUpperCase() : ''}${lastName ? lastName.charAt(0).toUpperCase() : ''}`;

  return (
    <View style={[
      styles.container,
      { width: size, height: size, borderRadius: size / 2, backgroundColor: backgroundColor }
    ]}>
      <Text style={[
        styles.initials,
        { fontSize: fontSize, color: textColor }
      ]}>
        {initials}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    fontFamily: fonts.semiBold,
  },
});

export default AvatarPlaceholder; 