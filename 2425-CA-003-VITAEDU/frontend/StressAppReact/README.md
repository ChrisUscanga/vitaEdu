# 📱 App de Detección de Estrés - React Native + Expo Go

Aplicación móvil desarrollada con **React Native + Expo Go**, orientada a la **detección del estrés académico** mediante la aplicación de tests psicológicos, juegos cognitivos y análisis de datos con un algoritmo predictivo. La app incluye navegación amigable, componentes visuales atractivos y una experiencia integral de bienestar para los usuarios.

---

## 🚀 Tecnologías y Librerías Principales

- ⚛️ JavaScript (Lenguaje principal)
- 📦 Expo Go
- 🧭 React Navigation
- 💬 React Native Modal & Alert
- 🎨 React Native Paper / UI Kitten
- 🌐 React Native WebView
- 📊 Victory Native / React Native Charts
- 🔐 AsyncStorage (manejo de tokens y sesión local)
- 📲 React Native Vibrate, ActivityIndicator, Iconos, etc.

---

## 🧭 Estructura de Pantallas

```ascii
📁 src
 ┣ 📂 screens
 ┃ ┣ 📄 LoginScreen.jsx
 ┃ ┣ 📄 RegistroScreen.jsx
 ┃ ┣ 📄 ResetPasswordScreen.jsx
 ┃ ┣ 📄 InicioScreen.jsx
 ┃ ┣ 📄 TestHomeScreen.jsx
 ┃ ┣ 📄 TestScreen.jsx
 ┃ ┣ 📄 TestRespuestaScreen.jsx
 ┃ ┣ 📄 GraficasScreen.jsx
 ┃ ┣ 📄 JuegoHomeScreen.jsx
 ┃ ┣ 📄 JuegoAlertaMental.jsx
 ┃ ┣ 📄 JuegoEstadoMental.jsx
 ┃ ┣ 📄 TestAlgoritmoScreen.jsx
 ┣ 📂 components
 ┃ ┣ 📄 SideMenu.jsx
 ┃ ┣ 📄 Header.jsx
 ┃ ┣ 📄 BottomTab.jsx
 ┣ 📂 config
 ┃ ┣ 📄 rutas.js
 ┃ ┣ 📄 theme.js
 ┣ 📂 services
 ┃ ┣ 📄 api.js
 ┃ ┣ 📄 auth.js
 ┣ 📂 utils
 ┃ ┣ 📄 helpers.js
 ┣ 📄 App.js
```

---

## 🔐 Flujo de Autenticación

1. **LoginScreen** → Valida credenciales vía API  
2. **RegistroScreen** → Registro de usuario nuevo  
3. **ResetPasswordScreen** → Restablecimiento por correo electrónico  
4. Almacenamiento seguro de sesión con `AsyncStorage`  
5. Redirección automática con navegación protegida según token  

---

## 🧪 Funcionalidades Clave

| Módulo                 | Descripción                                                       |
|------------------------|-------------------------------------------------------------------|
| **Login/Register**     | Autenticación y gestión de usuarios                               |
| **TestHome/Test**      | Aplicación de tests de estrés y bienestar emocional               |
| **Graficas**           | Visualización gráfica del estado del usuario                      |
| **Juegos**             | Juegos de alerta y estado mental con retroalimentación            |
| **Música**             | Reproductor de música relajante para reducir el estrés            |
| **Recomendaciones**    | Sugerencias personalizadas según resultados                       |
| **Configuración**      | Preferencias del usuario                                          |
| **Términos y condiciones** | Visualización en WebView                                      |

---

## 🧠 Integración con Algoritmo

- Los resultados de los tests y juegos alimentan un algoritmo de predicción de estrés.  
- Se usa comunicación RESTful con un backend en Spring Boot (API-Stress).  
- Evaluación y detección automática del nivel de estrés mediante `TestAlgoritmoScreen`.

---

## 📡 Servicios API (Ejemplo)

```js
// services/api.js
import axios from 'axios';
const API = axios.create({ baseURL: 'https://miapi.com/api' });

export const login = (data) => API.post('/auth/login', data);
export const getResultadosTest = (id) => API.get(`/resultados/${id}`);
export const registrarRespuestas = (data) => API.post('/test/responder', data);
```

---

## 📊 Visualización de Datos

- Gráficas construidas con `VictoryNative`  
- Resumen de resultados por usuario  
- Seguimiento histórico y feedback por pantalla `GraficasScreen`

---

## ⚙️ Recomendaciones de Uso

- Ejecutar con: `npx expo start`  
- Descargar **Expo Go App** en tu dispositivo móvil  
- Asegurar conexión activa con backend para respuestas en tiempo real

---

## 📁 Navegación Estructurada

- **Drawer Navigation** → Menú lateral (`SideMenu`)  
- **Stack Navigation** → Login, Registro, Recuperación  
- **Bottom Tab Navigation** → Juegos, Tests, Música, Configuración

---

## 👨‍💻 Desarrollador

**Christian Uscanga Parra**  
Desarrollador Mobile | React Native | JavaScript  
🔗 [GitHub](https://github.com/ChrisUscanga)

---
