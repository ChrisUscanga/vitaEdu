import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from '../screens/Auth/WelcomeScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import SignUpScreen from '../screens/Auth/SignUpScreen';
import RecoveryScreen from '../screens/Auth/AccountRecovery/RecoveryScreen';
import ResetPasswordScreen from '../screens/Auth/AccountRecovery/ResetPasswordScreen';
import MenuLateralNavigator from '../screens/MenuLateral/MenuLateralNavegacional/MenuLateralNavigator';
import CuestionarioScreen from '../screens/Home/PaginasPrincipales/CuestionarioScreen';
import TestsAlgoritmo from '../screens/Home/PaginasPrincipales/testAlgoritmo/TestsAlgoritmo';

const Stack = createStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="Recovery" component={RecoveryScreen} />
      <Stack.Screen name="MenuLateral" component={MenuLateralNavigator} />
      <Stack.Screen name="Cuestionario" component={CuestionarioScreen} />
      <Stack.Screen name="TestsAlgoritmo" component={TestsAlgoritmo} />
    </Stack.Navigator>
  );
}