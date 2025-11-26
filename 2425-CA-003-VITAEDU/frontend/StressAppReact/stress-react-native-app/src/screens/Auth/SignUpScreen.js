import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Platform,
  ScrollView,
  Modal,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useFonts } from 'expo-font';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import MultiSelect from 'react-native-multiple-select';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
// Corregir la ruta de importación del showToast
import { showToast } from '../../components/Toast/ToastManager';
import { registerStudent, validateStudentData } from '../../utils/studentAuth';
import { getUniversidades, getAreasByUniversidad } from '../../utils/api';
import { useUser } from '../../utils/userContext';

// Actualizar el estado inicial
export default function SignUpScreen({ navigation }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [showDatePicker, setShowDatePicker] = useState(false);
  // Mover estos estados al nivel superior
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { updateUserData } = useUser();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    birthDate: null,
    gender: '',
    nationality: '', // New field
    university: '', // Aquí se guardará el id
    customUniversity: '',
    showCustomUniversity: false,
    career: '', // Aquí se guardará el id del área
    semester: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [universidades, setUniversidades] = useState([]);
  const [areas, setAreas] = useState([]);
  const [loadingUniversidades, setLoadingUniversidades] = useState(false);
  const [loadingAreas, setLoadingAreas] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  // Calcular el rango de fechas permitido para mayores de edad (18+)
  const currentYear = new Date().getFullYear();
  const minDate = new Date(currentYear - 99, 0, 1); // 99 años atrás
  const maxDate = new Date(2006, 11, 31); // Hasta el 31 de diciembre de 2006

  // Font loading
  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('../../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    'Poppins-Bold': require('../../../assets/fonts/Poppins/Poppins-Bold.ttf'),
    'Poppins-Medium': require('../../../assets/fonts/Poppins/Poppins-Medium.ttf'),
  });

  const renderProgressBar = () => (
    <View style={styles.progressContainer}>
      <View style={styles.progressBar}>
        <View style={[styles.progress, { width: `${(currentStep / 3) * 100}%` }]} />
      </View>
      <Text style={styles.progressText}>Paso {currentStep} de 3</Text>
    </View>
  );

  // Update renderPersonalInfo
  const renderPersonalInfo = () => (
    <View>
      {/* Nombre */}
      <Text style={styles.sectionLabel}>Nombre(s)</Text>
      <View style={styles.inputContainer}>
        <Ionicons name="person-outline" size={20} color="#666" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Escribe tu nombre"
          placeholderTextColor="#aaa"
          value={formData.firstName}
          onChangeText={(text) => setFormData({...formData, firstName: text})}
        />
      </View>

      {/* Apellidos */}
      <Text style={styles.sectionLabel}>Apellidos</Text>
      <View style={styles.inputContainer}>
        <Ionicons name="person-outline" size={20} color="#666" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Escribe tus apellidos"
          placeholderTextColor="#aaa"
          value={formData.lastName}
          onChangeText={(text) => setFormData({...formData, lastName: text})}
        />
      </View>
      
      {/* Fecha de nacimiento */}
      <Text style={styles.sectionLabel}>Fecha de Nacimiento</Text>
      <View style={styles.inputContainer}>
        <Ionicons name="calendar-outline" size={20} color="#666" style={styles.inputIcon} />
        <TouchableOpacity
          style={styles.dateInput}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.dateText}>
            {formData.birthDate ?
              formData.birthDate.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }) :
              'Selecciona tu fecha de nacimiento'}
          </Text>
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker
            value={formData.birthDate || maxDate}
            mode="date"
            display="default"
            onChange={(event, date) => {
              setShowDatePicker(Platform.OS === 'ios');
              if (date) {
                setFormData({...formData, birthDate: date});
              }
            }}
            minimumDate={minDate}
            maximumDate={maxDate}
          />
        )}
      </View>
  
      {/* Nacionalidad */}
      <Text style={styles.sectionLabel}>Nacionalidad</Text>
      <View style={styles.genderContainer}>
        {['Mexicana', 'Extranjero'].map((nationality) => (
          <TouchableOpacity
            key={nationality}
            style={[
              styles.genderOption,
              formData.nationality === nationality && styles.genderOptionSelected
            ]}
            onPress={() => setFormData({...formData, nationality})}
          >
            <Text style={[
              styles.genderText,
              formData.nationality === nationality && styles.genderTextSelected
            ]}>{nationality}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Género */}
      <Text style={styles.sectionLabel}>Género</Text>
      <View style={styles.genderContainer}>
        {['Masculino', 'Femenino', 'Otro'].map((gender) => (
          <TouchableOpacity
            key={gender}
            style={[
              styles.genderOption,
              formData.gender === gender && styles.genderOptionSelected,
            ]}
            onPress={() => setFormData({ ...formData, gender })}
          >
            <Text
              style={[
                styles.genderText,
                formData.gender === gender && styles.genderTextSelected,
              ]}
            >
              {gender}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderAcademicInfo = () => (
    <View>
      {/* Universidad */}
      <Text style={styles.sectionLabel}>Selecciona tu universidad</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={formData.university}
          onValueChange={async (itemValue, itemIndex) => {
            setFormData({ ...formData, university: itemValue, career: '' });
            setAreas([]); // Limpiar áreas al cambiar universidad
          }}
          onFocus={handleOpenUniversidadPicker}
          style={styles.picker}
        >
          <Picker.Item label="Selecciona tu universidad" value="" />
          {universidades.map((uni) => (
            <Picker.Item key={uni.id} label={uni.nombre} value={uni.id} />
          ))}
        </Picker>
      </View>

      {/* Área de estudio */}
      <Text style={styles.sectionLabel}>Selecciona tu área de estudio</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={formData.career}
          onValueChange={(itemValue) => setFormData({ ...formData, career: itemValue })}
          onFocus={handleOpenAreaPicker}
          enabled={!!formData.university}
          style={styles.picker}
        >
          <Picker.Item label="Selecciona área" value="" />
          {areas.map((area) => (
            <Picker.Item key={area.id} label={area.nombre} value={area.id} />
          ))}
        </Picker>
      </View>
      {/* Grado */}
      <Text style={styles.sectionLabel}>Selecciona el grado en el que te encuentras</Text>
      <View style={styles.semesterContainer}>
        {['1-2', '3-4', '5-6', '7-8', '9-10', '11-12'].map((semester) => (
          <TouchableOpacity
            key={semester}
            style={[
              styles.semesterOption,
              formData.semester === semester && styles.semesterOptionSelected
            ]}
            onPress={() => setFormData({...formData, semester})}
          >
            <Text style={[
              styles.semesterText,
              formData.semester === semester && styles.semesterTextSelected
            ]}>{semester}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderAccountInfo = () => {
    const getPasswordStrength = (password) => {
      if (!password) return 0;
      let strength = 0;
      if (password.length >= 8) strength += 1;
      if (/[A-Z]/.test(password)) strength += 1;
      if (/[0-9]/.test(password)) strength += 1;
      if (/[!@#$%^&*]/.test(password)) strength += 1;
      return strength;
    };
  
    const renderPasswordStrength = () => {
      const strength = getPasswordStrength(formData.password);
      return (
        <View style={styles.strengthContainer}>
          <View style={styles.strengthBar}>
            <View style={[styles.strengthProgress, { width: `${(strength / 4) * 100}%`, backgroundColor: strength <= 1 ? '#ff4444' : strength <= 2 ? '#ffd700' : '#00c851' }]} />
          </View>
          <Text style={styles.strengthText}>
            {strength <= 1 ? 'Débil' : strength <= 2 ? 'Moderada' : 'Fuerte'}
          </Text>
        </View>
      );
    };
  
    return (
      <View>
        <Text style={styles.inputLabel}>Correo electrónico</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="ejemplo@correo.com"
            placeholderTextColor="#666"
            keyboardType="email-address"
            value={formData.email}
            onChangeText={(text) => setFormData({...formData, email: text})}
          />
        </View>
  
        <Text style={styles.inputLabel}>Contraseña</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu contraseña"
            placeholderTextColor="#666"
            secureTextEntry={!showPassword}
            value={formData.password}
            onChangeText={(text) => setFormData({...formData, password: text})}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
            <Ionicons name={showPassword ? "eye-outline" : "eye-off-outline"} size={20} color="#666" />
          </TouchableOpacity>
        </View>
        {renderPasswordStrength()}
        <Text style={styles.passwordRequirements}>
          La contraseña debe contener al menos 8 caracteres, incluyendo mayúsculas, números y símbolos
        </Text>
  
        <Text style={styles.inputLabel}>Confirmar contraseña</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Confirma tu contraseña"
            placeholderTextColor="#666"
            secureTextEntry={!showConfirmPassword}
            value={formData.confirmPassword}
            onChangeText={(text) => setFormData({...formData, confirmPassword: text})}
          />
          <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} style={styles.eyeIcon}>
            <Ionicons name={showConfirmPassword ? "eye-outline" : "eye-off-outline"} size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Checkbox de términos y condiciones */}
        <View style={styles.termsContainer}>
          <TouchableOpacity onPress={() => setAcceptedTerms(!acceptedTerms)} style={styles.checkbox}>
            {acceptedTerms && <Ionicons name="checkmark" size={18} color="#fff" />}
          </TouchableOpacity>
          <Text style={styles.termsText}>
            Acepto{' '}
            <Text style={styles.termsLink} onPress={() => setShowTermsModal(true)}>
              Términos y condiciones
            </Text>
          </Text>
        </View>

        {/* Modal de términos y condiciones */}
        <Modal
          visible={showTermsModal}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowTermsModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.termsModal}>
              <ScrollView>
                <Text style={styles.termsTitle}>Términos y Condiciones (versión resumida)</Text>
                <Text style={styles.termsBody}>
{`Aplicación VitaEdu – Monitoreo de Estrés Académico

1. Aceptación
Al crear una cuenta o usar la app, aceptas íntegramente estos Términos y Condiciones y nuestra Política de Privacidad.

2. Datos que recolectamos
- Fecha y hora de cada registro
- Año y semestre de estudios
- Edad y género (opcional)
- Carrera/área de estudio y universidad
- Respuestas a cuestionarios o minijuegos sobre bienestar académico
No solicitamos ni almacenamos datos considerados sensibles (por ejemplo, orientación sexual, religión, estado de salud clínica).

3. Finalidad del tratamiento
- Alimentar algoritmos de detección y pronóstico de estrés académico.
- Generar recomendaciones personalizadas de apoyo y recursos.
- Elaborar estadísticas anónimas para mejorar la investigación y los servicios de VitaEdu.

4. Uso y cesión de datos
- Tu información se procesa de forma seudonimizada: no se publicará tu identidad.
- Puedes autorizar, de forma voluntaria, que tus datos anónimos se integren en estudios académicos.
- No vendemos ni alquilamos tu información a terceros.

5. Seguridad y almacenamiento
- Los registros se cifran en tránsito y en reposo.
- Solo personal autorizado puede acceder a la base de datos.
- Conservaremos tus datos mientras tengas cuenta activa o hasta que solicites su eliminación.

6. Derechos del usuario
- Acceder, rectificar o eliminar tu información en cualquier momento desde la sección “Mi privacidad”.
- Retirar tu consentimiento sin costo; ello no afectará el uso legal previo de tus datos.

7. Limitación de responsabilidad
- La app se ofrece “tal cual”; los resultados son orientativos y no reemplazan asesoría profesional.
- En la máxima medida permitida por la ley, liberas a VitaEdu y sus asociados de demandas, daños y perjuicios derivados del uso de la aplicación o de la interpretación de sus datos.

8. Modificaciones
- Podremos actualizar estos términos; publicaremos la fecha de entrada en vigor. El uso continuo tras los cambios constituye aceptación de los mismos.

9. Ley aplicable y jurisdicción
- Estos Términos se rigen por la legislación mexicana. Cualquier controversia se someterá a los tribunales competentes de Veracruz, renunciando a otro fuero.

Al pulsar “Acepto”, confirmas que has leído y entendido este resumen, otorgas a VitaEdu permiso para tratar tus datos conforme se describe y te adhieres a la causa de mejorar la detección del estrés académico.`}
                </Text>
              </ScrollView>
              <TouchableOpacity style={styles.closeModalButton} onPress={() => setShowTermsModal(false)}>
                <Text style={styles.closeModalButtonText}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    );
  };
  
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
    progressContainer: {
      marginBottom: 20,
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
      fontFamily: 'Poppins-Regular',
      fontSize: 14,
      textAlign: 'center',
    },
    title: {
      fontSize: 32,
      fontFamily: 'Poppins-Bold',
      color: '#333',
      marginBottom: 30,
      textAlign: 'center',
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#f5f5f5',
      borderRadius: 12,
      marginBottom: 15,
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
    genderContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    genderOption: {
      flex: 1,
      padding: 15,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#E0E0E0',
      marginHorizontal: 5,
      alignItems: 'center',
    },
    genderOptionSelected: {
      backgroundColor: '#05abc4',
      borderColor: '#05abc4',
    },
    genderText: {
      color: '#666',
      fontFamily: 'Poppins-Medium',
      fontSize: 14,
    },
    genderTextSelected: {
      color: 'white',
    },
    picker: {
      flex: 1,
      height: 50,
    },
    customUniversityButton: {
      padding: 15,
      alignItems: 'center',
      marginBottom: 20,
    },
    customUniversityText: {
      color: '#05abc4',
      fontFamily: 'Poppins-Medium',
      fontSize: 14,
    },
    semesterContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    semesterOption: {
      width: '30%',
      padding: 15,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#E0E0E0',
      marginBottom: 10,
      alignItems: 'center',
    },
    semesterOptionSelected: {
      backgroundColor: '#05abc4',
      borderColor: '#05abc4',
    },
    semesterText: {
      color: '#666',
      fontFamily: 'Poppins-Medium',
      fontSize: 14,
    },
    semesterTextSelected: {
      color: 'white',
    },
    nextButton: {
      backgroundColor: '#05abc4',
      padding: 15,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 20,
    },
    nextButtonText: {
      color: '#fff',
      fontSize: 18,
      fontFamily: 'Poppins-Medium',
    },
    dropdownButton: {
      width: '100%',
      height: 50,
      backgroundColor: '#f5f5f5',
      borderRadius: 12,
      paddingHorizontal: 15,
    },
    dropdownButtonText: {
      color: '#333',
      fontFamily: 'Poppins-Regular',
      fontSize: 16,
      textAlign: 'left',
    },
    dropdown: {
      borderRadius: 12,
      backgroundColor: 'white',
    },
    dropdownRowText: {
      color: '#333',
      fontFamily: 'Poppins-Regular',
      fontSize: 16,
    },
    dateInput: {
      flex: 1,
      paddingVertical: 15,
      paddingHorizontal: 20,
      justifyContent: 'center',
      backgroundColor: '#f5f5f5',
      borderRadius: 12,
    },
    dateText: {
      fontFamily: 'Poppins-Regular',
      fontSize: 16,
      color: '#333',
    },
    pickerContainer: {
      backgroundColor: '#f5f5f5',
      borderRadius: 12,
      marginBottom: 15,
      paddingHorizontal: 15,
      justifyContent: 'center',
      height: 50,
      borderWidth: 1,
      borderColor: '#E0E0E0',
    },
    picker: {
      color: '#333',
      fontFamily: 'Poppins-Regular',
    },
    sectionLabel: {
      fontSize: 16,
      fontFamily: 'Poppins-Medium',
      color: '#333',
      marginBottom: 5,
    },
    // Add these new styles
    inputLabel: {
      fontSize: 14,
      fontFamily: 'Poppins-Medium',
      color: '#333',
      marginBottom: 8,
      marginLeft: 4,
    },
    eyeIcon: {
      padding: 10,
    },
    strengthContainer: {
      marginTop: 8,
      marginBottom: 16,
    },
    strengthBar: {
      height: 4,
      backgroundColor: '#E0E0E0',
      borderRadius: 2,
      overflow: 'hidden',
    },
    strengthProgress: {
      height: '100%',
      borderRadius: 2,
    },
    strengthText: {
      fontSize: 12,
      fontFamily: 'Poppins-Regular',
      color: '#666',
      marginBottom: 16,
      marginTop: 4,
      lineHeight: 16,
    },
    passwordRequirements: {
      fontSize: 12,
      fontFamily: 'Poppins-Regular',
      color: '#666',
      marginBottom: 16,
      marginTop: 4,
      lineHeight: 16,
    },
    termsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 10,
      marginBottom: 10,
    },
    checkbox: {
      width: 22,
      height: 22,
      borderRadius: 6,
      borderWidth: 2,
      borderColor: '#05abc4',
      backgroundColor: '#05abc4',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    termsText: {
      fontSize: 13,
      color: '#333',
      fontFamily: 'Poppins-Regular',
    },
    termsLink: {
      color: '#05abc4',
      textDecorationLine: 'underline',
      fontFamily: 'Poppins-Medium',
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.4)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    termsModal: {
      backgroundColor: '#fff',
      borderRadius: 18,
      padding: 24,
      width: '90%',
      maxHeight: '80%',
      elevation: 8,
    },
    termsTitle: {
      fontSize: 18,
      fontFamily: 'Poppins-Bold',
      color: '#05abc4',
      marginBottom: 12,
      textAlign: 'center',
    },
    termsBody: {
      fontSize: 13,
      color: '#333',
      fontFamily: 'Poppins-Regular',
      marginBottom: 18,
    },
    closeModalButton: {
      backgroundColor: '#05abc4',
      borderRadius: 8,
      paddingVertical: 10,
      alignItems: 'center',
      marginTop: 10,
    },
    closeModalButtonText: {
      color: '#fff',
      fontFamily: 'Poppins-Medium',
      fontSize: 15,
    },
  });

  const handleRegister = async () => {
    try {
      // Validar datos
      const validation = validateStudentData(formData);
      if (!validation.isValid) {
        // Mostrar el primer error encontrado
        const firstError = Object.values(validation.errors)[0];
        showToast.error.generic(firstError);
        return;
      }

      showToast.loading();
      // Construir el objeto para la API
      const dataToSend = {
        nombre: formData.firstName.trim(),
        apellidoPaterno: formData.lastName.trim().split(' ')[0] || '',
        apellidoMaterno: formData.lastName.trim().split(' ').slice(1).join(' ') || '',
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: 'ESTUDIANTE',
        fechaNacimiento: formData.birthDate ? formData.birthDate.toISOString().split('T')[0] : null,
        nacionalidad: formData.nationality,
        genero: formData.gender,
        grado: formData.semester,
        universidadId: formData.university,
        areaId: formData.career
      };
      const response = await registerStudent(dataToSend);
      
      if (response.registrationSuccess) {
        // Mostrar mensaje de éxito
        showToast.success.accountCreated();
        setTimeout(() => {
          navigation.reset({
            index: 0,
            routes: [{ 
              name: 'Login',
              params: { 
                email: formData.email,
                message: 'Cuenta creada exitosamente. Por favor inicia sesión.'
              }
            }],
          });
        }, 1500);
        return;
      } else {
        showToast.error.generic('Error al crear la cuenta');
      }
    } catch (error) {
      console.error('Error en registro:', error);
      showToast.error.generic(
        error.response?.data?.message || 
        'Error al crear la cuenta. Por favor, intenta de nuevo.'
      );
    }
  };

  // Cargar universidades al abrir el picker
  const handleOpenUniversidadPicker = async () => {
    if (universidades.length === 0 && !loadingUniversidades) {
      setLoadingUniversidades(true);
      try {
        const data = await getUniversidades();
        setUniversidades(data);
      } catch (error) {
        showToast.error.generic('Error al cargar universidades');
      } finally {
        setLoadingUniversidades(false);
      }
    }
  };

  // Cargar áreas al abrir el picker de áreas
  const handleOpenAreaPicker = async () => {
    if (formData.university && areas.length === 0 && !loadingAreas) {
      setLoadingAreas(true);
      try {
        const selectedUni = universidades.find(u => u.id === formData.university);
        if (selectedUni) {
          const data = await getAreasByUniversidad(selectedUni.id);
          setAreas(data);
        }
      } catch (error) {
        showToast.error.generic('Error al cargar áreas');
      } finally {
        setLoadingAreas(false);
      }
    }
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ImageBackground
      source={require('../../../assets/img/inicio/fondo.png')}
      style={styles.container}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={32} color="#333" />
      </TouchableOpacity>

      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        extraScrollHeight={20}
      >
        <View style={styles.cardContainer}>
          <View style={styles.card}>
            {renderProgressBar()}
            <Text style={styles.title}>
              {currentStep === 1 ? "Información Personal" :
               currentStep === 2 ? "Información Académica" :
               "Crear Cuenta"}
            </Text>

            {currentStep === 1 && renderPersonalInfo()}
            {currentStep === 2 && renderAcademicInfo()}
            {currentStep === 3 && renderAccountInfo()}

            {/* Botón de siguiente/crear cuenta */}
            <TouchableOpacity
              style={[styles.nextButton, currentStep === 3 && !acceptedTerms && { backgroundColor: '#ccc' }]}
              onPress={() => {
                if (currentStep < 3) {
                  setCurrentStep(currentStep + 1);
                } else if (acceptedTerms) {
                  handleRegister();
                }
              }}
              disabled={currentStep === 3 && !acceptedTerms}
            >
              <Text style={styles.nextButtonText}>
                {currentStep === 3 ? "Crear cuenta" : "Siguiente"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </ImageBackground>
  );
}