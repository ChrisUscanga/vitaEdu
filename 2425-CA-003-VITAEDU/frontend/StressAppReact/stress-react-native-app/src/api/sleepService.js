import { API_URL } from '../constants/config';

export const sleepService = {
  // Guardar registro de sueño
  saveSleepRecord: async (sleepData) => {
    try {
      const response = await fetch(`${API_URL}/sleep/record`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sleepData),
      });

      if (!response.ok) {
        throw new Error('Error al guardar el registro de sueño');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en saveSleepRecord:', error);
      throw error;
    }
  },

  // Obtener registros de sueño de un estudiante
  getSleepRecords: async (studentId) => {
    try {
      const response = await fetch(`${API_URL}/sleep/records/${studentId}`);
      
      if (!response.ok) {
        throw new Error('Error al obtener los registros de sueño');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en getSleepRecords:', error);
      throw error;
    }
  }
}; 