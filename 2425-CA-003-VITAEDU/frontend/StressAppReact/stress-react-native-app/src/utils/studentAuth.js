import api, { API_BASE_URL } from './api';
import { tokenManager } from './tokenManager';

export const registerStudent = async (studentData) => {
  try {
    console.log('=== DEBUG REGISTER ===');
    console.log('Datos recibidos del formulario:', {
      firstName: studentData.firstName,
      lastName: studentData.lastName,
      birthDate: studentData.birthDate,
      nationality: studentData.nationality,
      gender: studentData.gender,
      university: studentData.university,
      customUniversity: studentData.customUniversity,
      career: studentData.career,
      semester: studentData.semester,
      email: studentData.email,
      password: studentData.password ? '***' : 'undefined'
    });
    
    // Construir el objeto exactamente como lo espera la API
    const formattedData = {
      nombre: studentData.nombre,
      apellidoPaterno: studentData.apellidoPaterno,
      apellidoMaterno: studentData.apellidoMaterno,
      email: studentData.email,
      password: studentData.password,
      role: studentData.role || 'ESTUDIANTE',
      fechaNacimiento: studentData.fechaNacimiento,
      nacionalidad: studentData.nacionalidad,
      genero: studentData.genero,
      grado: studentData.grado,
      universidadId: studentData.universidadId,
      areaId: studentData.areaId
    };

    console.log('Datos formateados a enviar:', {
      nombre: formattedData.nombre,
      apellidoPaterno: formattedData.apellidoPaterno,
      apellidoMaterno: formattedData.apellidoMaterno,
      fechaNacimiento: formattedData.fechaNacimiento,
      nacionalidad: formattedData.nacionalidad,
      genero: formattedData.genero,
      universidad: formattedData.universidad,
      area: formattedData.area,
      grado: formattedData.grado,
      email: formattedData.email,
      password: '***'
    });
    console.log('URL completa:', `${API_BASE_URL}/users/register`);

    // Realizar la petición de registro
    const response = await api.post('/estudiantes/register', formattedData, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    console.log('Respuesta del servidor de registro:', response.data);

    // Manejar diferentes tipos de respuesta del servidor
    const isSuccess = response.data.status === 'Éxito' || 
                     response.data.success === true || 
                     response.data.message?.includes('exitoso') || 
                     response.status === 201 ||
                     (response.data && response.data.id); // Nuevo: éxito si viene un id

    if (isSuccess) {
      console.log('Registro exitoso, intentando login automático...');
      
      // Esperar 2 segundos para dar tiempo al backend de procesar el registro
      await new Promise(resolve => setTimeout(resolve, 2000));

      try {
        console.log('Intentando login automático...');
        const loginResponse = await api.post('/users/login', {
          email: formattedData.email,
          password: formattedData.password
        });

        console.log('Respuesta del login automático:', loginResponse.data);

        // Manejar la estructura real de la respuesta del servidor
        const token = loginResponse.data.token || loginResponse.data.accessToken;
        const userData = loginResponse.data.user;

            if (token && userData) {
      // Formatear los datos del usuario para que coincidan con el formato esperado
      const formattedUserData = {
        nombre: userData.nombre || userData.name,
        apellidos: userData.apellidos || `${userData.apellidoPaterno || ''} ${userData.apellidoMaterno || ''}`.trim(),
        email: userData.email,
        role: userData.role || 'student',
        id: userData.id,
        // Datos adicionales del servidor
        fechaNacimiento: userData.fechaNacimiento,
        nacionalidad: userData.nacionalidad,
        genero: userData.genero,
        universidad: userData.universidad?.nombre || userData.universidad,
        area: userData.area || userData.especialidad,
        grado: userData.grado,
        fechaRegistro: userData.fechaRegistro,
        edad: userData.edad,
        cedula: userData.cedula
      };

      console.log('Datos del usuario formateados para guardar:', formattedUserData);
      await tokenManager.saveAuthData(token, formattedUserData);
          
          return {
            accessToken: token,
            user: formattedUserData,
            message: loginResponse.data.message,
            registrationSuccess: true
          };
        }
      } catch (loginError) {
        console.error('Error en login automático:', loginError);
        // Si falla el login, devolvemos la respuesta del registro
        return {
          ...response.data,
          registrationSuccess: true,
          loginError: true
        };
      }
    }

    return {
      ...response.data,
      registrationSuccess: isSuccess
    };

  } catch (error) {
    console.error('=== ERROR REGISTER ===');
    console.error('Error completo:', error);
    console.error('Error response:', error.response);
    console.error('Error response data:', error.response?.data);
    console.error('Error response status:', error.response?.status);
    console.error('Error response headers:', error.response?.headers);
    console.error('Error request:', error.request);
    console.error('Error config:', error.config);
    throw error;
  }
};

// Función para login de estudiantes
export const loginStudent = async (email, password) => {
  try {
    console.log('=== DEBUG LOGIN ===');
    console.log('Email enviado:', email);
    console.log('Password enviado:', password ? '***' : 'undefined');
    console.log('URL completa:', `${API_BASE_URL}/users/login`);
    
    const requestData = {
      email: email.trim().toLowerCase(),
      password
    };
    
    console.log('Datos a enviar:', {
      email: requestData.email,
      password: requestData.password ? '***' : 'undefined'
    });

    const response = await api.post('/users/login', requestData);
    
    console.log('Respuesta exitosa:', response.data);

    // Manejar la estructura real de la respuesta del servidor
    const token = response.data.token || response.data.accessToken;
    const userData = response.data.user;

    if (token && userData) {
      // Formatear los datos del usuario para que coincidan con el formato esperado
      const formattedUserData = {
        nombre: userData.nombre || userData.name,
        apellidos: userData.apellidos || `${userData.apellidoPaterno || ''} ${userData.apellidoMaterno || ''}`.trim(),
        email: userData.email,
        role: userData.role || 'student',
        id: userData.id,
        // Datos adicionales del servidor
        fechaNacimiento: userData.fechaNacimiento,
        nacionalidad: userData.nacionalidad,
        genero: userData.genero,
        universidad: userData.universidad?.nombre || userData.universidad,
        area: userData.area || userData.especialidad,
        grado: userData.grado,
        fechaRegistro: userData.fechaRegistro,
        edad: userData.edad,
        cedula: userData.cedula
      };

      console.log('Datos del usuario formateados para guardar:', formattedUserData);
      await tokenManager.saveAuthData(token, formattedUserData);
      
      // Devolver la respuesta en el formato esperado
      return {
        accessToken: token,
        user: formattedUserData,
        message: response.data.message
      };
    } else {
      throw new Error('Respuesta del servidor incompleta');
    }

  } catch (error) {
    console.error('=== ERROR LOGIN ===');
    console.error('Error completo:', error);
    console.error('Error response:', error.response);
    console.error('Error response data:', error.response?.data);
    console.error('Error response status:', error.response?.status);
    console.error('Error response headers:', error.response?.headers);
    console.error('Error request:', error.request);
    console.error('Error config:', error.config);
    throw error;
  }
};

// Función para validar los datos del formulario
export const validateStudentData = (data) => {
  const errors = {};

  // Validar campos requeridos
  if (!data.firstName?.trim()) errors.firstName = 'El nombre es requerido';
  if (!data.lastName?.trim()) errors.lastName = 'Los apellidos son requeridos';
  if (!data.birthDate) errors.birthDate = 'La fecha de nacimiento es requerida';
  if (!data.nationality) errors.nationality = 'La nacionalidad es requerida';
  if (!data.gender) errors.gender = 'El género es requerido';
  if (!data.university) errors.university = 'La universidad es requerida';
  if (data.university === 'Otra' && !data.customUniversity?.trim()) {
    errors.customUniversity = 'Debes especificar tu universidad';
  }
  if (!data.career) errors.career = 'El área de estudio es requerida';
  if (!data.semester) errors.semester = 'El grado es requerido';
  
  // Validar email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email?.trim()) {
    errors.email = 'El correo electrónico es requerido';
  } else if (!emailRegex.test(data.email)) {
    errors.email = 'El correo electrónico no es válido';
  }

  // Validar contraseña
  if (!data.password) {
    errors.password = 'La contraseña es requerida';
  } else if (data.password.length < 8) {
    errors.password = 'La contraseña debe tener al menos 8 caracteres';
  } else if (!/[A-Z]/.test(data.password)) {
    errors.password = 'La contraseña debe contener al menos una mayúscula';
  } else if (!/[0-9]/.test(data.password)) {
    errors.password = 'La contraseña debe contener al menos un número';
  } else if (!/[!@#$%^&*]/.test(data.password)) {
    errors.password = 'La contraseña debe contener al menos un símbolo';
  }

  // Validar confirmación de contraseña
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Las contraseñas no coinciden';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}; 