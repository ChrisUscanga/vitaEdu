import { StyleSheet, Text, View, TouchableOpacity, ImageBackground, Image } from 'react-native';
import { useFonts } from 'expo-font';

export default function WelcomeScreen({ navigation }) {
  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('../../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Bold': require('../../../assets/fonts/Poppins/Poppins-Bold.ttf'),
    'Poppins-Medium': require('../../../assets/fonts/Poppins/Poppins-Medium.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ImageBackground 
      source={require('../../../assets/img/inicio/fondo.png')}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Bienvenido a</Text>
        <Image 
          source={require('../../../assets/img/inicio/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.subtitle}>
        Detecta, equilibra, supera. La IA que cuida tu mente.
        </Text>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.loginButton} 
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.signupButton}
          onPress={() => navigation.navigate('SignUp')}
        >
          <Text style={styles.signupButtonText}>Registrarse</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 38,
    color: '#333',
    fontFamily: 'Poppins-Regular',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 40,
    fontFamily: 'Poppins-Regular',
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 50,
  },
  loginButton: {
    backgroundColor: '#05abc4',
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
  },
  signupButton: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  signupButtonText: {
    color: '#05abc4',
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
  },
  logo: {
    width: 500,
    height: 100,
    marginBottom: 25,
  },
});