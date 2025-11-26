import React, { createContext, useContext, useState, useEffect } from 'react';
import { getUserInfo } from './api';
import { tokenManager } from './tokenManager';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser debe ser usado dentro de un UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUserData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Primero verificar si hay un token válido
      const isAuthenticated = await tokenManager.isAuthenticated();
      
      if (!isAuthenticated) {
        console.log('No hay usuario autenticado, saltando carga de datos');
        setUserData(null);
        setLoading(false);
        return;
      }
      
      console.log('Token encontrado, verificando si es válido...');
      
      // Intentar obtener información del usuario desde la API para validar el token
      try {
        const userInfo = await getUserInfo();
        
        // Formatear los datos para que coincidan con el formato esperado por la app
        const formattedUserData = {
          nombre: userInfo.nombre || userInfo.name,
          apellidos: userInfo.apellidos || `${userInfo.apellidoPaterno || ''} ${userInfo.apellidoMaterno || ''}`.trim(),
          email: userInfo.email,
          role: userInfo.role || 'student',
          id: userInfo.id || userInfo.idEstudiante,
          // Datos adicionales del servidor
          fechaNacimiento: userInfo.fechaNacimiento,
          nacionalidad: userInfo.nacionalidad,
          genero: userInfo.genero,
          universidad: userInfo.universidad || userInfo.universidadNombre,
          area: userInfo.area || userInfo.areaNombre,
          grado: userInfo.grado,
          fechaRegistro: userInfo.fechaRegistro,
          edad: userInfo.edad
        };
        
        setUserData(formattedUserData);
        console.log('Token válido, datos del usuario cargados');
      } catch (apiError) {
        console.error('Token inválido o expirado, limpiando datos...');
        
        // Si el token no es válido, limpiar todos los datos
        await tokenManager.clearAuthData();
        setUserData(null);
        setError('Sesión expirada, por favor inicia sesión nuevamente');
      }
    } catch (error) {
      console.error('Error general al cargar datos del usuario:', error);
      setUserData(null);
    } finally {
      setLoading(false);
    }
  };

  const refreshUserData = () => {
    loadUserData();
  };

  const updateUserData = (newUserData) => {
    // Formatear los datos para que coincidan con el formato esperado por la app
    const formattedUserData = {
      nombre: newUserData.nombre || newUserData.name,
      apellidos: newUserData.apellidos || `${newUserData.apellidoPaterno || ''} ${newUserData.apellidoMaterno || ''}`.trim(),
      email: newUserData.email,
      role: newUserData.role || 'student',
      id: newUserData.id || newUserData.idEstudiante,
      // Datos adicionales del servidor
      fechaNacimiento: newUserData.fechaNacimiento,
      nacionalidad: newUserData.nacionalidad,
      genero: newUserData.genero,
      universidad: newUserData.universidad || newUserData.universidadNombre,
      area: newUserData.area || newUserData.areaNombre,
      grado: newUserData.grado,
      fechaRegistro: newUserData.fechaRegistro,
      edad: newUserData.edad
    };
    
    setUserData(formattedUserData);
  };

  const clearUserData = () => {
    setUserData(null);
    setError(null);
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const value = {
    userData,
    loading,
    error,
    refreshUserData,
    updateUserData,
    clearUserData,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}; 