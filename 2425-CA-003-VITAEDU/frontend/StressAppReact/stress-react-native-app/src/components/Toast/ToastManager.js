import { View, ActivityIndicator } from 'react-native';
import Toast, { BaseToast } from 'react-native-toast-message';

export const showToast = {
  loading: () => {
    Toast.show({
      type: 'info',
      text1: 'Cargando...',
      text2: 'Por favor espere...',
      position: 'top',
      topOffset: 60,
      visibilityTime: 3000,
      autoHide: true,
      props: {
        loading: true
      }
    });
  },

  sendingCode: () => {
    Toast.show({
      type: 'info',
      text1: 'Enviando código',
      text2: 'Por favor espere...',
      position: 'top',
      topOffset: 60,
      visibilityTime: 3000,
      autoHide: true,
      props: {
        loading: true
      }
    });
  },

  // Add new loading toast for password reset
  resettingPassword: () => {
    Toast.show({
      type: 'info',
      text1: 'Cambiando contraseña',
      text2: 'Por favor espere...',
      position: 'top',
      topOffset: 60,
      visibilityTime: 3000,
      autoHide: true,
      props: {
        loading: true
      }
    });
  },

  success: {
    accountCreated: () => {
      Toast.show({
        type: 'success',
        text1: '¡Cuenta creada con éxito!',
        text2: 'Bienvenido a Vita Edu 👋🏻',
        position: 'top',
        topOffset: 60,
        visibilityTime: 5000,  // Aumentado a 5 segundos
        autoHide: true,
      });
    },

    loginSuccess: (userName) => {
      Toast.show({
        type: 'success',
        text1: '¡Inicio de sesión exitoso!',
        text2: `Bienvenido ${userName}`,
        position: 'top',
        topOffset: 60,
        visibilityTime: 3000,
        autoHide: true,
      });
    },

    codeSent: () => {
      Toast.show({
        type: 'success',
        text1: '¡Código enviado!',
        text2: 'Revisa tu correo electrónico',
        position: 'top',
        topOffset: 60,
        visibilityTime: 5000,
        autoHide: true,
      });
    },

    codeVerified: () => {
      Toast.show({
        type: 'success',
        text1: '¡Código verificado!',
        text2: 'Ahora puedes restablecer tu contraseña',
        position: 'top',
        topOffset: 60,
        visibilityTime: 3000,
        autoHide: true,
      });
    },
    passwordReset: () => {
        Toast.show({
          type: 'success',
          text1: '¡Contraseña actualizada!',
          text2: 'Tu contraseña ha sido cambiada exitosamente',
          position: 'top',
          topOffset: 60,
          visibilityTime: 3000,
          autoHide: true,
        });
      }
  },
  

  error: {
    generic: (message) => {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: message || 'Algo salió mal. Intenta de nuevo.',
        position: 'top',
        topOffset: 60,
        visibilityTime: 3000,
        autoHide: true,
      });
    }
  }
};

// Modificar la configuración del toast para agregar la animación de carga
export const toastConfig = {
  info: (props) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: '#05abc4',
        backgroundColor: '#ffffff',
      }}
      contentContainerStyle={{
        paddingHorizontal: 15,
      }}
      text1Style={{
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
      }}
      text2Style={{
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
      }}
      renderLeadingIcon={() => props.props?.loading ? (
        <View style={{
          paddingLeft: 15,
          justifyContent: 'center'
        }}>
          <ActivityIndicator size="small" color="#05abc4" />
        </View>
      ) : null}
    />
  ),
  error: (props) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: '#ff4444',
        backgroundColor: '#ffffff',
      }}
      text1Style={{
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
      }}
      text2Style={{
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
      }}
    />
  ),
  success: (props) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: '#00C851',
        backgroundColor: '#ffffff',
      }}
      contentContainerStyle={{
        paddingHorizontal: 15,
      }}
      text1Style={{
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
      }}
      text2Style={{
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
      }}
    />
  ),
};