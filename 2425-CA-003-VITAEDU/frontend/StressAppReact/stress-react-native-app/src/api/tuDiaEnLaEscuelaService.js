import { API_URL } from '../../constants/config';
import { tokenManager } from '../../utils/tokenManager';

export const tuDiaEnLaEscuelaService = {
  saveGameResult: async (resultData) => {
    try {
      const token = await tokenManager.getToken();
      const response = await fetch(`${API_URL}/tudíaenlaescuela/result`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(resultData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al guardar el resultado del juego');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en saveGameResult:', error);
      throw error;
    }
  },

  // Puedes agregar otras funciones aquí para obtener resultados pasados, etc.
}; 