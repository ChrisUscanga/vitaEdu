import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import fonts from '../../../constants/fonts';
import { useNavigation } from '@react-navigation/native';

const settingsOptions = [
  { id: 'profile', icon: 'person-outline', label: 'Configurar perfil', screen: 'Configurar perfil' },
  { id: 'password', icon: 'lock-closed-outline', label: 'Cambiar contraseña', screen: 'ResetPassword' },
  { id: 'data', icon: 'create-outline', label: 'Actualizar datos' },
  { id: 'theme', icon: 'color-palette-outline', label: 'Cambiar tema' },
  { id: 'language', icon: 'language-outline', label: 'Lenguaje' },
];

export default function AjustesScreen() {
  const navigation = useNavigation();

  const handlePressOption = (option) => {
    console.log('Option pressed:', option.id);
    if (option.screen) {
      navigation.navigate(option.screen);
    }
    // Aquí irá la lógica para otras opciones que no naveguen
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {settingsOptions.map((option, index) => (
          <TouchableOpacity
            key={option.id}
            style={styles.settingItem}
            onPress={() => handlePressOption(option)}
            activeOpacity={0.7}
          >
            <View style={styles.itemLeft}>
              <Ionicons name={option.icon} size={24} color="#333" style={styles.itemIcon} />
              <Text style={styles.itemLabel}>{option.label}</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={20} color="#ccc" />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingTop: 10,
    paddingBottom: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemIcon: {
    marginRight: 15,
  },
  itemLabel: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: '#222',
  },
}); 