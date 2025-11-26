import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Platform,
  Keyboard,
  ScrollView,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useFonts } from 'expo-font';
import { Ionicons } from '@expo/vector-icons';
import { showToast } from '../../components/Toast/ToastManager';
import { loginStudent } from '../../utils/studentAuth';
import { useUser } from '../../utils/userContext';

export default function LoginScreen({ navigation, route }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { updateUserData } = useUser();

  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('../../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Bold': require('../../../assets/fonts/Poppins/Poppins-Bold.ttf'),
    'Poppins-Medium': require('../../../assets/fonts/Poppins/Poppins-Medium.ttf'),
  });

  const handleLogin = async () => {
    if (!email || !password) {
      showToast.error.generic('Por favor ingresa tu correo y contraseña');
      return;
    }

    try {
      setIsLoading(true);
      console.log('=== INICIANDO LOGIN ===');
      console.log('Email:', email);
      console.log('Password:', password ? '***' : 'undefined');
      
      // 1. Hacer login
      const response = await loginStudent(email, password);
      console.log('Respuesta del loginStudent:', response);
      
      if (response && response.accessToken) {
        // 2. Usar la información del usuario que viene en la respuesta del login
        console.log('Información del usuario del login:', response.user);
        
        // 3. Actualizar el contexto con la información del login
        console.log('Actualizando contexto de usuario...');
        updateUserData(response.user);
        
        // 4. Mostrar mensaje de éxito
        console.log('Mostrando toast de éxito...');
        showToast.success.loginSuccess(response.user.nombre);
        
        // 5. Navegar al MenuLateral
        console.log('Navegando a MenuLateral...');
        navigation.replace('MenuLateral');
      } else {
        console.error('Respuesta del servidor sin accessToken:', response);
        showToast.error.generic('Error en la respuesta del servidor');
      }
    } catch (error) {
      console.error('=== ERROR EN LOGIN ===');
      console.error('Error completo:', error);
      console.error('Error response:', error.response);
      console.error('Error response data:', error.response?.data);
      console.error('Error response status:', error.response?.status);
      
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Error al iniciar sesión. Por favor, verifica tus credenciales.';
      
      showToast.error.generic(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDismissKeyboard = () => {
    if (Platform.OS !== 'web') {
      Keyboard.dismiss();
    }
  };

  if (!fontsLoaded) {
    return null;
  }

  // Usar ScrollView nativo en web, KeyboardAwareScrollView en móviles
  const ScrollComponent = Platform.OS === 'web' ? ScrollView : KeyboardAwareScrollView;

  return (
    <ImageBackground
      source={require('../../../assets/img/inicio/fondo.png')}
      style={styles.container}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={32} color="#333" />
      </TouchableOpacity>

      <ScrollComponent
        contentContainerStyle={styles.scrollContainer}
        {...(Platform.OS !== 'web' && {
          keyboardShouldPersistTaps: 'handled',
          enableOnAndroid: true,
          extraScrollHeight: 0,
        })}
        {...(Platform.OS === 'web' && {
          keyboardShouldPersistTaps: 'never',
        })}
      >
        <View style={styles.cardContainer}>
          <TouchableOpacity 
            activeOpacity={1} 
            onPress={handleDismissKeyboard}
            style={styles.dismissArea}
          />
          
          <View style={styles.card}>
            <Text style={styles.title}>Iniciar Sesión</Text>
            <Text style={styles.subtitle}>Ingresa tus credenciales para continuar</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Correo electrónico"
                placeholderTextColor="#666"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                editable={!isLoading}
                selectTextOnFocus={true}
                {...(Platform.OS === 'web' && {
                  autoFocus: false,
                  blurOnSubmit: false,
                })}
              />
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor="#666"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                autoComplete="password"
                editable={!isLoading}
                selectTextOnFocus={true}
                {...(Platform.OS === 'web' && {
                  autoFocus: false,
                  blurOnSubmit: false,
                })}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color="#666"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
            >
              <Text style={styles.loginButtonText}>
                {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </Text>
            </TouchableOpacity>

            <View style={styles.forgotPasswordContainer}>
              <Text style={styles.forgotPasswordText}>¿Se te olvidó tu contraseña?</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Recovery')}>
                <Text style={styles.recoverAccountText}>Recuperar cuenta</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>O</Text>
              <View style={styles.divider} />
            </View>

            <TouchableOpacity
              style={styles.signUpButton}
              onPress={() => navigation.navigate('SignUp')}
            >
              <Text style={styles.signUpButtonText}>Crear cuenta</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollComponent>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 1,
    padding: 10,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  dismissArea: {
    flex: 1,
    minHeight: 50,
  },
  card: {
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    paddingTop: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Poppins-Bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: 'Poppins-Regular',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    marginBottom: 15,
    paddingHorizontal: 15,
    ...(Platform.OS === 'web' && {
      cursor: 'text',
    }),
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    padding: 15,
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#333',
    ...(Platform.OS === 'web' && {
      outlineStyle: 'none',
      cursor: 'text',
    }),
  },
  eyeIcon: {
    padding: 10,
    ...(Platform.OS === 'web' && {
      cursor: 'pointer',
    }),
  },
  loginButton: {
    backgroundColor: '#05abc4',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    ...(Platform.OS === 'web' && {
      cursor: 'pointer',
    }),
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
  },
  loginButtonDisabled: {
    opacity: 0.7,
    ...(Platform.OS === 'web' && {
      cursor: 'not-allowed',
    }),
  },
  forgotPasswordContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    gap: 5,
  },
  forgotPasswordText: {
    color: '#666',
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
  },
  recoverAccountText: {
    color: '#05abc4',
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    ...(Platform.OS === 'web' && {
      cursor: 'pointer',
    }),
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 30,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    color: '#666',
    paddingHorizontal: 10,
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
  },
  signUpButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#05abc4',
    ...(Platform.OS === 'web' && {
      cursor: 'pointer',
    }),
  },
  signUpButtonText: {
    color: '#05abc4',
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
  },
});