import React, { useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  withSpring, 
  useSharedValue,
  interpolate
} from 'react-native-reanimated';

import HomeScreen from '../PaginasPrincipales/Inicio/HomeScreen';
import TestScreen from '../PaginasPrincipales/Test/TestScreen';
import GraficasScreen from '../PaginasPrincipales/Graficas/GraficasScreen';

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

const TabBarIcon = ({ focused, name, index }) => {
  return (
    <View style={[
      styles.iconButton,
      focused && styles.iconButtonActive,
      focused && styles.iconButtonElevated
    ]}>
      <Ionicons 
        name={name} 
        size={24} 
        color={focused ? 'white' : '#8e8e93'} 
      />
    </View>
  );
};

export default function TabNavigator() {
  const tabPosition = useSharedValue(0);

  return (
    <Tab.Navigator
      initialRouteName="Inicio"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          let index = 0;

          if (route.name === 'Inicio') {
            iconName = focused ? 'home' : 'home-outline';
            index = 0;
          } else if (route.name === 'Gráficas') {
            iconName = focused ? 'stats-chart' : 'stats-chart-outline';
            index = 1;
          } else if (route.name === 'Test') {
            iconName = focused ? 'clipboard' : 'clipboard-outline';
            index = 2;
          }

          return (
            <TabBarIcon 
              focused={focused} 
              name={iconName} 
              index={index}
            />
          );
        },
        tabBarActiveTintColor: '#05abc4',
        tabBarInactiveTintColor: '#8e8e93',
        headerShown: false, // Asegúrate de que esto esté en false
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarItemStyle: styles.tabBarItem,
        tabBarShowLabel: true,
      })}
      screenListeners={({ route }) => ({
        tabPress: () => {
          let index = 0;
          if (route.name === 'Inicio') index = 0;
          else if (route.name === 'Calendario') index = 1;
          else if (route.name === 'Gráficas') index = 2;
          else if (route.name === 'Test') index = 3;
          
          tabPosition.value = withSpring(index, {
            damping: 15,
            stiffness: 120
          });
        }
      })}
    >
      <Tab.Screen 
        name="Inicio" 
        component={HomeScreen} 
      />
      <Tab.Screen 
        name="Gráficas" 
        component={GraficasScreen} 
      />
      <Tab.Screen 
        name="Test" 
        component={TestScreen} 
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  animatedCircle: {
    position: 'absolute',
    bottom: 25,
    left: '50%',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFD700',
    zIndex: 1,
    shadowColor: '#FFD700',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    paddingHorizontal: 10,
    paddingBottom: 15,
  },
  iconButtonElevated: {
   // Ajustado para mantener la elevación proporcional
    shadowColor: '#05abc4',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  tabBarLabel: {
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    marginBottom: 8,
  },
  tabBarItem: {
    height: 60,
    padding: 5,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginTop: 5,
  },
  iconButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  iconButtonActive: {
    backgroundColor: '#05abc4',
  },

  iconButtonElevated: {
    top: -20,
    shadowColor: '#05abc4',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  centerButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#05abc4',
    justifyContent: 'center',
    alignItems: 'center',
    top: -20,
    shadowColor: '#05abc4',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  
  centerButtonActive: {
    backgroundColor: '#0490a7',
  },
});