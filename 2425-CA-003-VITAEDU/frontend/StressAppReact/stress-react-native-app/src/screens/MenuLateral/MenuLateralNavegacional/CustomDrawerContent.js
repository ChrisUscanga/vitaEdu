import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import fonts from '../../../constants/fonts';
import AvatarPlaceholder from '../../../components/AvatarPlaceholder';
import { tokenManager } from '../../../utils/tokenManager';

const mainMenuItems = [
  { icon: 'game-controller-outline', label: 'Juegos', screen: 'Juegos' },
  { icon: 'musical-notes-outline', label: 'Música', screen: 'Música' },
  { icon: 'document-text-outline', label: 'Términos y condiciones', screen: 'Términos' },
  { icon: 'settings-outline', label: 'Ajustes', screen: 'Ajustes' },
];

const secondaryMenuItems = [
  { icon: 'help-circle-outline', label: 'Solicitar ayuda', screen: 'Ayuda' },
];

const CustomDrawerContent = ({ navigation, userData, roleText }) => {
  // Función para cerrar sesión
  const handleLogout = async () => {
    await tokenManager.clearAuthData();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View style={styles.drawerContent}>
      <View style={styles.userSection}>
        <View style={styles.userInfo}>
          {userData ? (
            <AvatarPlaceholder
              firstName={userData.nombre}
              lastName={userData.apellidos}
              size={60}
              fontSize={24}
              backgroundColor="#05abc4"
            />
          ) : (
            <AvatarPlaceholder
              firstName="U"
              lastName=""
              size={60}
              fontSize={24}
              backgroundColor="#05abc4"
            />
          )}
          <View style={styles.userTextContainer}>
            <Text style={styles.userName}>
              {userData ? `${userData.nombre} ${userData.apellidos}` : 'Usuario'}
            </Text>
            <Text style={styles.userRole}>{roleText}</Text>
          </View>
        </View>
      </View>

      {/* Menú principal */}
      <View style={styles.menuItemsSection}>
        {mainMenuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.screen)}
            activeOpacity={0.7}
          >
            <Ionicons name={item.icon} size={20} color="#38b2ac" style={styles.menuIcon} />
            <Text
              style={styles.menuItemText}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Separador */}
      <View style={styles.separator} />

      {/* Menú secundario */}
      <View style={styles.menuItemsSection}>
        {secondaryMenuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.screen)}
            activeOpacity={0.7}
          >
            <Ionicons name={item.icon} size={20} color="#38b2ac" style={styles.menuIcon} />
            <Text
              style={[styles.menuItemText, styles.menuItemTextSecondary]}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Espaciador para empujar el logout y versión abajo */}
      <View style={{ flex: 1 }} />

      {/* Versión de la app */}
      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>VITaEDu v1.1.1</Text>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={18} color="#FF5A5A" />
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 0,
  },
  userSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userTextContainer: {
    marginLeft: 15,
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontFamily: fonts.semiBold,
    color: '#333',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: '#666',
  },
  menuItemsSection: {
    marginTop: 10,
    paddingHorizontal: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  menuItemActive: {
    backgroundColor: '#e0f7fa',
  },
  menuIcon: {
    marginRight: 10,
  },
  menuItemText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: '#222',
    letterSpacing: 0.1,
    flex: 1,
    textAlignVertical: 'center',
    lineHeight: 18,
    paddingRight: 2,
  },
  menuItemTextSecondary: {
    color: '#666',
    fontFamily: fonts.regular,
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 8,
    marginHorizontal: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff0f0',
    padding: 10,
    borderRadius: 10,
    width: '85%',
    alignSelf: 'center',
    marginBottom: 10,
  },
  logoutText: {
    marginLeft: 10,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: '#FF5A5A',
    letterSpacing: 0.1,
  },
  versionContainer: {
    alignItems: 'center',
    marginBottom: 2,
    backgroundColor: 'transparent',
  },
  versionText: {
    fontSize: 13,
    color: '#05abc4',
    fontFamily: fonts.semiBold,
    letterSpacing: 1,
  },
});

export default CustomDrawerContent; 