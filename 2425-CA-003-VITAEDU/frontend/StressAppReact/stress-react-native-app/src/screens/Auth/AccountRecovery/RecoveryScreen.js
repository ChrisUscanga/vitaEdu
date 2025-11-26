import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Platform,
  Keyboard,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useFonts } from 'expo-font';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { showToast } from '../../../components/Toast/ToastManager';

export default function RecoveryScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isCodeSent, setIsCodeSent] = useState(false);

  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('../../../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Bold': require('../../../../assets/fonts/Poppins/Poppins-Bold.ttf'),
    'Poppins-Medium': require('../../../../assets/fonts/Poppins/Poppins-Medium.ttf'),
  });

  const handleSendCode = () => {
    if (!email) {
      showToast.error.generic('Por favor ingresa tu correo electrónico');
      return;
    }
    showToast.sendingCode();
    setTimeout(() => {
      setIsCodeSent(true);
      showToast.success.codeSent();
    }, 2000);
  };

  const handleVerifyCode = () => {
    if (!verificationCode) {
      showToast.error.generic('Por favor ingresa el código de verificación');
      return;
    }
    showToast.sendingCode();
    setTimeout(() => {
      showToast.success.codeVerified();
      navigation.navigate('ResetPassword');
    }, 2000);
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ImageBackground
      source={require('../../../../assets/img/inicio/fondo.png')}
      style={styles.container}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={32} color="#333" />
      </TouchableOpacity>

      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        extraScrollHeight={Platform.OS === 'ios' ? 0 : 20}
        enableAutomaticScroll={true}
        keyboardOpeningTime={0}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={Keyboard.dismiss}
          style={styles.touchableContainer}
        >
          <View style={styles.cardContainer}>
            <View style={styles.card}>
              <Text style={styles.title}>Recuperar Cuenta</Text>
              <Text style={styles.subtitle}>
                {!isCodeSent
                  ? 'Ingresa tu correo electrónico para recibir un código de verificación'
                  : 'Ingresa el código de verificación enviado a tu correo'}
              </Text>

              {!isCodeSent ? (
                <>
                  <View style={styles.inputContainer}>
                    <Ionicons name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Correo electrónico"
                      placeholderTextColor="#666"
                      keyboardType="email-address"
                      value={email}
                      onChangeText={setEmail}
                    />
                  </View>

                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleSendCode}
                  >
                    <Text style={styles.buttonText}>Enviar Código</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <View style={styles.inputContainer}>
                    <Ionicons name="key-outline" size={20} color="#666" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Código de verificación"
                      placeholderTextColor="#666"
                      keyboardType="number-pad"
                      value={verificationCode}
                      onChangeText={setVerificationCode}
                      maxLength={6}
                    />
                  </View>

                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleVerifyCode}
                  >
                    <Text style={styles.buttonText}>Verificar Código</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.resendButton}
                    onPress={handleSendCode}
                  >
                    <Text style={styles.resendButtonText}>Reenviar código</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </TouchableOpacity>
      </KeyboardAwareScrollView>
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
  touchableContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  cardContainer: {
    justifyContent: 'flex-end',
    marginTop: 'auto',
  },
  card: {
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    paddingTop: 30,
    // Remove paddingBottom to avoid margin with keyboard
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
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: 'Poppins-Regular',
    paddingHorizontal: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    marginBottom: 20,
    paddingHorizontal: 15,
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
  },
  button: {
    backgroundColor: '#05abc4',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
  },
  resendButton: {
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  resendButtonText: {
    color: '#05abc4',
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
  },
});