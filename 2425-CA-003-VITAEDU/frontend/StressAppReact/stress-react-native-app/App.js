import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AuthStack from './src/navigation/AuthStack';
import Toast from 'react-native-toast-message';
import { toastConfig } from './src/components/Toast/ToastManager';
import { UserProvider } from './src/utils/userContext';

export default function App() {
  return (
    <UserProvider>
    <NavigationContainer>
      <AuthStack />
      <Toast config={toastConfig} />
    </NavigationContainer>
    </UserProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
