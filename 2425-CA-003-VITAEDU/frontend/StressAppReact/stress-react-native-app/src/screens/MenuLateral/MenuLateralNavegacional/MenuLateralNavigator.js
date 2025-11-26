import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, StyleSheet, TouchableOpacity, Text, StatusBar, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TabNavigator from '../../Home/Tabs/TabNavigator';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import fonts from '../../../constants/fonts';
import { SPACING } from '../../../constants/spacing';
import TerminosScreen from '../MenuLateralScreen/TerminosScreen';
import AjustesScreen from '../MenuLateralScreen/AjustesScreen';
import PerfilConfigScreen from '../MenuLateralScreen/PerfilConfigScreen';
import ResetPasswordScreen from '../../Auth/AccountRecovery/ResetPasswordScreen';
import CustomDrawerContent from './CustomDrawerContent';
import JuegosScreen from '../../Juegos/JuegosScreen';
import AlertaMentalGameScreen from '../../Juegos/AlertaMental/AlertaMentalGameScreen';
import TuDiaEnLaEscuelaScreen from '../../Juegos/TuDiaEnLaEscuela/TuDiaEnLaEscuelaScreen';
import { useUser } from '../../../utils/userContext';
import AvatarPlaceholder from '../../../components/AvatarPlaceholder';

const Drawer = createDrawerNavigator();

export default function MenuLateralNavigator() {
  const { userData } = useUser();

  const getRoleText = (role) => {
    switch (role?.toLowerCase()) {
      case 'student':
        return 'Estudiante';
      case 'admin':
        return 'Administrador';
      case 'teacher':
        return 'Profesor';
      default:
        return 'Usuario';
    }
  };

  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent 
          {...props} 
          userData={userData}
          roleText={getRoleText(userData?.role)}
        />
      )}
      screenOptions={({ navigation, route }) => {
        // Detectar si estamos en la tab de Test
        let isTestScreen = false;
        if (route?.state?.routes) {
          // Si hay rutas anidadas, buscar la activa
          const tabRoute = route.state.routes[route.state.index];
          isTestScreen = tabRoute?.name === 'Test';
        }
        return {
        headerShown: true,
        headerLeft: () => (
          <TouchableOpacity
            onPress={() => navigation.toggleDrawer()}
            style={styles.menuButton}
          >
              <Ionicons name="menu" size={28} color={isTestScreen ? '#05abc4' : '#fff'} />
          </TouchableOpacity>
        ),
        headerStyle: {
            backgroundColor: isTestScreen ? '#fff' : '#ffffff',
          elevation: 0,
          shadowOpacity: 0,
          height: SPACING.HEADER_HEIGHT,
          paddingTop: SPACING.HEADER_PADDING_TOP,
        },
        headerTitleStyle: {
          fontFamily: fonts.medium,
          color: '#222',
          fontSize: 17,
          marginTop: 0,
          marginLeft: 0,
        },
        headerTitleAlign: 'left',
        headerTitleContainerStyle: {
          marginLeft: 0,
          paddingLeft: 0,
        },
        drawerStyle: {
          backgroundColor: '#ffffff',
          width: 290,
          paddingTop: SPACING.DRAWER_PADDING_TOP,
        },
        drawerType: 'front',
        contentStyle: {
          paddingTop: 0,
        },
        };
      }}
    >
      <Drawer.Screen 
        name="MainTabs" 
        component={TabNavigator}
        options={({ navigation, route }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? 'Inicio';
          const isTestScreen = routeName === 'Test' || routeName === 'Gráficas';
          const isGraficasScreen = routeName === 'Gráficas';
          return {
            ...(isGraficasScreen
              ? {
                  headerTitle: '',
                  headerTitleStyle: { color: 'transparent' },
                  headerTitleAlign: 'left',
                  headerTitleContainerStyle: { marginLeft: 0, paddingLeft: 0 },
                  headerStyle: {
                    backgroundColor: '#fff',
                    elevation: 0,
                    shadowOpacity: 0,
                    height: 56,
                    paddingTop: 8,
                  },
                }
              : {
                  headerTitle: '',
                  headerStyle: {
                    backgroundColor: isTestScreen ? '#fff' : '#05abc4',
                    elevation: 0,
                    shadowOpacity: 0,
                    height: SPACING.HEADER_HEIGHT,
                    paddingTop: SPACING.HEADER_PADDING_TOP,
                  },
                  headerTitleStyle: {
                    fontFamily: fonts.medium,
                    color: 'transparent',
                    fontSize: 17,
                    marginTop: 0,
                    marginLeft: 0,
                  },
                  headerTitleAlign: 'left',
                  headerTitleContainerStyle: {
                    marginLeft: 0,
                    paddingLeft: 0,
                  },
                }),
            headerLeft: () => (
              <TouchableOpacity
                onPress={() => navigation.toggleDrawer()}
                style={styles.menuButton}
              >
                <Ionicons name="menu" size={28} color={routeName === 'Inicio' ? '#fff' : '#05abc4'} />
              </TouchableOpacity>
            ),
          };
        }}
      />
      <Drawer.Screen 
        name="Términos" 
        component={TerminosScreen}
        options={{
          headerTitle: 'Términos y Condiciones',
        }}
      />
      <Drawer.Screen 
        name="Ajustes" 
        component={AjustesScreen}
        options={{
          headerTitle: 'Ajustes',
        }}
      />
      <Drawer.Screen 
        name="Configurar perfil" 
        component={PerfilConfigScreen}
        options={{
          headerTitle: 'Configurar perfil',
        }}
      />
      <Drawer.Screen 
        name="ResetPassword" 
        component={ResetPasswordScreen}
        options={{
          headerTitle: 'Cambiar Contraseña',
          headerShown: false,
        }}
      />
      <Drawer.Screen 
        name="Juegos"
        component={JuegosScreen}
        options={{
          headerTitle: 'Videojuegos',
        }}
      />
      <Drawer.Screen 
        name="AlertaMentalGame"
        component={AlertaMentalGameScreen}
        options={{
          headerTitle: 'Alerta Mental',
          headerShown: true,
        }}
      />
      <Drawer.Screen 
        name="TuDiaEnLaEscuela"
        component={TuDiaEnLaEscuelaScreen}
        options={{
          headerTitle: 'Tu Día en la Escuela',
          headerShown: true,
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  menuButton: {
    marginLeft: 15,
    padding: 5,
    marginTop: 0,
  },
});