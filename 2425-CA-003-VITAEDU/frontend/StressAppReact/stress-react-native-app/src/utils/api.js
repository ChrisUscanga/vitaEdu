import axios from 'axios';
import { tokenManager } from './tokenManager';

// Configuración de la URL de la API
export const API_BASE_URL = 'https://vita-edu-api-775898548536.northamerica-south1.run.app/api/v1';

// Configuración de axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000,
});

// Interceptor para requests
api.interceptors.request.use(
  async (config) => {
    try {
      // No agregar token para las rutas de login, registro de usuario o registro de estudiante
      if (!config.url.includes('/users/login') && !config.url.includes('/users/register') && !config.url.includes('/estudiantes/register')) {
        const token = await tokenManager.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        } else {
        }
      } else {
      }
      return config;
    } catch (error) {
      return Promise.reject(error);
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para responses
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await tokenManager.clearAuthData();
    }
    return Promise.reject(error);
  }
);

export const loginUser = async (email, password) => {
  try {
    const response = await api.post('/users/login', {
      email,
      password,
    });
    
    // Manejar tanto 'token' como 'accessToken' en la respuesta
    const token = response.data.token || response.data.accessToken;
    
    if (token) {
      await tokenManager.saveAuthData(
        token,
        response.data.user
      );
    }
    
    return response.data;
  } catch (error) {
    console.error('Error en login:', error);
    throw error;
  }
};

// Función para obtener información del usuario
export const getUserInfo = async () => {
  try {
    console.log('=== GET USER INFO ===');
    console.log('URL completa:', `${API_BASE_URL}/users/me`);
    console.log('Obteniendo token para la petición...');
    
    const token = await tokenManager.getToken();
    console.log('Token obtenido:', token ? 'Sí' : 'No');
    
    if (!token) {
      throw new Error('No hay token disponible');
    }
    
    // Usar endpoint genérico /users/me en lugar de /estudiantes/me
    const response = await api.get('/users/me');
    
    console.log('Respuesta exitosa de getUserInfo:', response.data);
    return response.data;
  } catch (error) {
    if (error.message === 'No hay token disponible') {
      console.log('No hay token disponible para obtener información del usuario');
    } else {
      console.error('=== ERROR GET USER INFO ===');
      console.error('Error completo:', error);
      console.error('Error response:', error.response);
      console.error('Error response data:', error.response?.data);
      console.error('Error response status:', error.response?.status);
    }
    throw error;
  }
};

// Obtener todas las universidades
export const getUniversidades = async () => {
  try {
    const response = await api.get('/universidades');
    return response.data; // Se espera un array de universidades
  } catch (error) {
    console.error('Error al obtener universidades:', error);
    throw error;
  }
};

// Obtener áreas por id de universidad
export const getAreasByUniversidad = async (idUniversidad) => {
  try {
    const response = await api.get(`/areas/universidad/${idUniversidad}`);
    return response.data; // Se espera un array de áreas
  } catch (error) {
    console.error('Error al obtener áreas:', error);
    throw error;
  }
};

export default api;