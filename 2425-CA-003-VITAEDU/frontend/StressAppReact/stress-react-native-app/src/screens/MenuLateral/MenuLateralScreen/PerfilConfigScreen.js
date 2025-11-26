import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image, ActionSheetIOS, Platform, Modal, Linking, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import fonts from '../../../constants/fonts';
import AvatarPlaceholder from '../../../components/AvatarPlaceholder';
import * as ImagePicker from 'expo-image-picker';
import { useFonts } from 'expo-font';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import JuegosScreen from '../../Juegos/JuegosScreen';
import AlertaMentalGameScreen from '../../Juegos/AlertaMental/AlertaMentalGameScreen';
import { useUser } from '../../../utils/userContext';

export default function PerfilConfigScreen({ navigation }) {
  const { userData } = useUser();
  const [currentStep, setCurrentStep] = useState(1);
  const [nickname, setNickname] = useState('');
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [profileImage, setProfileImage] = useState(null);
  const [showImageOptions, setShowImageOptions] = useState(false);

  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('../../../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Bold': require('../../../../assets/fonts/Poppins/Poppins-Bold.ttf'),
    'Poppins-Medium': require('../../../../assets/fonts/Poppins/Poppins-Medium.ttf'),
  });

  useEffect(() => {
    requestMediaLibraryPermissions();
    // Cargar datos del usuario desde el contexto
    if (userData) {
      setName(userData.nombre || '');
      setLastName(userData.apellidos || '');
      setEmail(userData.email || '');
      setNickname(userData.nickname || '');
    }
  }, [userData]);

  const requestMediaLibraryPermissions = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        alert(
          'Se necesita permiso para acceder a la galería de fotos para cambiar tu foto de perfil.'
        );
        return false;
      }
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestMediaLibraryPermissions();
    if (!hasPermission) {
      setShowImageOptions(false);
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setProfileImage(result.assets[0].uri);
    }
    setShowImageOptions(false);
  };

  const handleImageOption = (option) => {
    if (option === 'view') {
      if (profileImage) {
        console.log('Ver imagen:', profileImage);
        // Implementar visualizador de imagen si es necesario
      } else {
        alert('No hay imagen de perfil para ver.');
      }
    } else if (option === 'change') {
      pickImage();
    }
    setShowImageOptions(false);
  };

  const handleSaveProfile = () => {
    // Lógica para guardar el perfil (apodo, nombre, apellido, imagen)
    console.log('Guardar perfil:', { nickname, name, lastName, profileImage });
    // Mostrar mensaje de éxito
    // showToast.success.generic('Perfil actualizado');
    // Navegar o realizar otra acción
  };

  const renderProgressBar = () => (
    <View style={styles.progressContainer}>
      <View style={styles.progressBar}>
        <View style={[styles.progress, { width: `${(currentStep / 2) * 100}%` }]} />
      </View>
      <Text style={styles.progressText}>Paso {currentStep} de 2</Text>
    </View>
  );

  const renderImageStepContent = () => (
    <View style={styles.stepContent}>
      <View style={styles.profileImageSection}>
        <View style={styles.imageContainer}>
          {profileImage ? (
            <Image source={{ uri: profileImage }} style={styles.profileImage} />
          ) : (
            <AvatarPlaceholder firstName={name} lastName={lastName} size={120} fontSize={48} backgroundColor="#38b2ac" textColor="#fff" />
          )}
        </View>
        <TouchableOpacity style={styles.editImageIcon} onPress={() => setShowImageOptions(true)} activeOpacity={0.7}>
          <Ionicons name="pencil" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderInputsStepContent = () => (
    <View style={styles.stepContent}>
      <View style={styles.formSection}>
        <Text style={styles.inputLabel}>Apodo</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={20} color="#666" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            value={nickname}
            onChangeText={setNickname}
            placeholder="Tu apodo"
            placeholderTextColor="#aaa"
          />
        </View>

        <Text style={styles.inputLabel}>Nombre</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={20} color="#666" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Tu nombre"
            placeholderTextColor="#aaa"
          />
        </View>

        <Text style={styles.inputLabel}>Apellido</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={20} color="#666" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            value={lastName}
            onChangeText={setLastName}
            placeholder="Tu apellido"
            placeholderTextColor="#aaa"
          />
        </View>
      </View>
    </View>
  );

  const renderEmailSection = () => (
     <View style={styles.emailSection}>
        <Text style={styles.sectionTitle}>Información de Cuenta</Text>
         <Text style={styles.inputLabel}>Correo electrónico</Text>
        <View style={styles.inputContainer}>
           <Ionicons name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
          <TextInput
            style={[styles.input, styles.disabledInput]}
            value={email}
            editable={false}
          />
        </View>
      </View>
  );

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ImageBackground
      source={require('../../../../assets/img/inicio/fondo.png')}
      style={styles.container}
    >
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        extraScrollHeight={20}
        enableAutomaticScroll={true}
        keyboardOpeningTime={0}
      >
        <View style={styles.cardContainer}> 
          <View style={styles.card}> 

            <View style={styles.headerContainer}> 
               <TouchableOpacity 
                 onPress={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : navigation.goBack()} 
                 style={styles.arrowButtonLeft}
               > 
                 <Ionicons name="arrow-back" size={24} color="#333" /> 
               </TouchableOpacity> 
              <Text style={styles.title}>Configurar Perfil</Text>
               <TouchableOpacity 
                 onPress={() => currentStep === 1 ? setCurrentStep(2) : null}
                 style={styles.arrowButtonRight}
                 disabled={currentStep === 2}
               > 
                 {currentStep === 1 && <Ionicons name="arrow-forward" size={24} color="#333" />} 
               </TouchableOpacity> 
            </View>

            {renderProgressBar()}

            {currentStep === 1 && renderImageStepContent()}
            {currentStep === 2 && renderInputsStepContent()}

             {renderEmailSection()}

            {currentStep === 2 && (
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile} activeOpacity={0.8}>
                <Text style={styles.saveButtonText}>Guardar Cambios</Text>
              </TouchableOpacity>
            )}

          </View>
        </View>

      </KeyboardAwareScrollView>

      {Platform.OS !== 'ios' && (
        <Modal
          transparent={true}
          visible={showImageOptions}
          animationType="slide"
          onRequestClose={() => setShowImageOptions(false)}
        >
          <TouchableOpacity style={styles.modalOverlay} onPress={() => setShowImageOptions(false)} activeOpacity={1}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Opciones de Imagen</Text>
              <View style={styles.modalSeparator} />
              <TouchableOpacity style={styles.modalOption} onPress={() => handleImageOption('view')}>
                <Text style={styles.modalOptionText}>Ver imagen</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalOption} onPress={() => handleImageOption('change')}>
                <Text style={styles.modalOptionText}>Cambiar imagen</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalOption, styles.modalCancel]} onPress={() => setShowImageOptions(false)}>
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      )}
      {Platform.OS === 'ios' && (
           <ActionSheetIOS
              visible={showImageOptions}
              options={['Cancelar', 'Ver imagen', 'Cambiar imagen']}
              cancelButtonIndex={0}
              onPress={(buttonIndex) => {
                if (buttonIndex === 1) {
                  handleImageOption('view');
                } else if (buttonIndex === 2) {
                  handleImageOption('change');
                }
              }}
            />
      )}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingTop: 40,
  },
   cardContainer: {
     flex: 1,
     justifyContent: 'flex-end',
   },
   card: {
     backgroundColor: 'white',
     borderTopLeftRadius: 30,
     borderTopRightRadius: 30,
     borderRadius: 0,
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
     width: '100%',
   },
  progressContainer: {
    width: '100%',
    marginBottom: 20,
    marginTop: 10,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    marginBottom: 10,
  },
  progress: {
    height: '100%',
    backgroundColor: '#05abc4',
    borderRadius: 2,
  },
  progressText: {
    color: '#666',
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  arrowButtonLeft: {
    padding: 10,
  },
  arrowButtonRight: {
    padding: 10,
  },
  stepContent: {
    width: '100%',
  },
  profileImageSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    position: 'relative',
  },
  imageContainer: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: '#38b2ac',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  editImageIcon: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#38b2ac',
    borderRadius: 20,
    padding: 7,
    borderWidth: 3,
    borderColor: '#fff',
    elevation: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 30,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: fonts.semiBold,
    color: '#222',
    textAlign: 'center',
    marginBottom: 15,
  },
  modalSeparator: {
    height: 1,
    backgroundColor: '#eee',
    marginBottom: 15,
  },
  modalOption: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  modalOptionText: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: '#007bff',
  },
  modalCancel: {
    marginTop: 20,
  },
  modalCancelText: {
    fontSize: 18,
    fontFamily: fonts.semiBold,
    color: '#ff3b30',
  },
  formSection: {
    marginTop: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: '#333',
    marginBottom: 8,
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 0,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: '#222',
  },
  disabledInput: {
    backgroundColor: '#e9ecef',
    color: '#6c757d',
  },
  saveButton: {
    backgroundColor: '#38b2ac',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
    width: '100%',
    shadowColor: '#38b2ac',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: fonts.semiBold,
  },
  emailSection: {
    width: '100%',
    paddingTop: 20,
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 19,
    fontFamily: fonts.semiBold,
    color: '#222',
    marginBottom: 18,
  },
}); 