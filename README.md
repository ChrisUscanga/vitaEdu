<div align="center">

# 🎓 VitaEdu - Sistema de Gestión de Estrés Académico

![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.3-brightgreen?style=for-the-badge&logo=spring)
![React Native](https://img.shields.io/badge/React%20Native-0.79.2-61DAFB?style=for-the-badge&logo=react)
![Expo](https://img.shields.io/badge/Expo-~53.0.9-000020?style=for-the-badge&logo=expo)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=for-the-badge&logo=postgresql)
![Java](https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=java)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript)

**Sistema integral para la detección, evaluación y gestión del estrés académico en estudiantes universitarios**

[🚀 Características](#-características) • [📋 Requisitos](#-requisitos-previos) • [⚙️ Instalación](#️-instalación) • [🏗️ Arquitectura](#️-arquitectura-del-sistema) • [📱 Funcionalidades](#-funcionalidades-principales) • [📚 Documentación](#-documentación)

</div>

---

<div align="center">

## ⚠️ IMPORTANTE - Acceso al Dataset

</div>

### 📊 Dataset del Proyecto

Este proyecto utiliza un dataset que se encuentra disponible en la siguiente ubicación:

🔗 **[Acceder al Dataset en Google Drive](https://drive.google.com/file/d/1k48JQl8miZemgzLbxhev1I9B3MwAnucp/view?usp=sharing)**

### 🔐 Restricciones de Acceso

> **⛔ NOTA IMPORTANTE**  
> 
> **El acceso al dataset solo está permitido para personas afiliadas a la Universidad Tecnológica del Centro de Veracruz.**
> 
> 🏛️ **Universidad Tecnológica del Centro de Veracruz**
> 
> Si eres miembro de la universidad y necesitas acceso al dataset, por favor contacta al equipo del proyecto para obtener los permisos correspondientes.

---

## 📖 Sobre el Proyecto

**VitaEdu** es una plataforma completa desarrollada para ayudar a estudiantes universitarios a identificar, gestionar y reducir sus niveles de estrés académico. El sistema combina una **API REST robusta** construida con Spring Boot y una **aplicación móvil** desarrollada en React Native con Expo, ofreciendo una experiencia integral de bienestar estudiantil.

### 🎯 Objetivos Principales

- ✅ **Evaluación de Estrés**: Tests psicológicos validados para medir niveles de estrés
- ✅ **Seguimiento Personalizado**: Análisis histórico de resultados y tendencias
- ✅ **Recomendaciones Inteligentes**: Sugerencias personalizadas basadas en resultados
- ✅ **Gamificación**: Juegos cognitivos para reducir estrés y mejorar el bienestar
- ✅ **Visualización de Datos**: Gráficas interactivas para análisis de progreso
- ✅ **Multi-Universidad**: Soporte para múltiples instituciones educativas

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                      VITAEDU - ARQUITECTURA                      │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────┐         ┌──────────────────────┐
│                      │         │                      │
│   📱 FRONTEND        │◄───────►│   🔧 BACKEND         │
│   React Native       │  REST   │   Spring Boot        │
│   + Expo             │   API   │   + JWT Auth         │
│                      │         │                      │
└──────────────────────┘         └──────────────────────┘
                                          │
                                          │ JPA/Hibernate
                                          ▼
                                 ┌──────────────────────┐
                                 │                      │
                                 │   🗄️ DATABASE        │
                                 │   PostgreSQL         │
                                 │   (Render.com)       │
                                 │                      │
                                 └──────────────────────┘
```

### 📦 Componentes Principales

| Componente | Tecnología | Descripción |
|-----------|-----------|-------------|
| **Backend API** | Spring Boot 3.2.3 + Java 17 | API REST con autenticación JWT y seguridad |
| **Frontend Mobile** | React Native 0.79.2 + Expo ~53.0.9 | Aplicación móvil multiplataforma |
| **Base de Datos** | PostgreSQL 16 | Almacenamiento de datos relacional |
| **Autenticación** | JWT (jjwt 0.11.5) | Tokens de acceso y refresh |
| **Navegación** | React Navigation 7.x | Stack, Drawer y Tab Navigation |

---

## 📁 Estructura del Proyecto

```
vitaEdu/
│
├── 📂 backend/
│   └── 📂 Stress-api-springBoot/
│       └── 📂 API-Stress/
│           ├── 📄 pom.xml                    # Configuración Maven
│           ├── 📄 Dockerfile                 # Configuración Docker
│           ├── 📄 README.md                  # Documentación Backend
│           └── 📂 src/
│               ├── 📂 main/
│               │   ├── 📂 java/com/voice/
│               │   │   ├── 📄 ApiRestVoiceAgentApplication.java
│               │   │   ├── 📂 config/        # CORS, Security
│               │   │   ├── 📂 controller/    # 11 Controllers REST
│               │   │   ├── 📂 dto/           # 15 DTOs
│               │   │   ├── 📂 exception/     # 8 Excepciones personalizadas
│               │   │   ├── 📂 model/         # 17 Entidades JPA
│               │   │   ├── 📂 repository/    # 13 Repositorios
│               │   │   ├── 📂 security/      # JWT, UserDetails
│               │   │   └── 📂 service/       # 9 Servicios
│               │   └── 📂 resources/
│               │       ├── 📄 application.properties
│               │       └── 📄 application-dev.properties
│               └── 📂 test/
│
└── 📂 frontend/
    └── 📂 StressAppReact/
        └── 📂 stress-react-native-app/
            ├── 📄 package.json               # Dependencias npm
            ├── 📄 app.json                   # Configuración Expo
            ├── 📄 App.js                     # Punto de entrada
            ├── 📄 README.md                  # Documentación Frontend
            ├── 📂 assets/                    # Imágenes, fuentes, iconos
            │   ├── 📂 fonts/                 # Calistoga, Nunito, Poppins, Titan One, Urbanist
            │   └── 📂 img/                   # Recursos visuales
            └── 📂 src/
                ├── 📂 api/                   # Servicios API (test, sleep, juegos)
                ├── 📂 components/            # Componentes reutilizables
                │   ├── 📂 Modal/             # Modales informativos
                │   └── 📂 Toast/             # Notificaciones
                ├── 📂 constants/             # Config, fuentes, espaciado
                ├── 📂 hooks/                 # Custom hooks
                ├── 📂 navigation/            # AuthStack
                ├── 📂 screens/               # Pantallas de la app
                │   ├── 📂 Auth/              # Login, Registro, Recuperación
                │   ├── 📂 Home/              # Inicio, Gráficas, Test
                │   ├── 📂 Juegos/            # Juegos cognitivos
                │   └── 📂 MenuLateral/       # Drawer Navigation
                └── 📂 utils/                 # Helpers, contextos, API utils
```

---

## 🔧 Backend - API REST Spring Boot

### 🛠️ Stack Tecnológico

| Categoría | Tecnología | Versión |
|-----------|-----------|---------|
| **Framework** | Spring Boot | 3.2.3 |
| **Lenguaje** | Java | 17 |
| **Build Tool** | Maven | 3.8+ |
| **Base de Datos** | PostgreSQL | Runtime |
| **ORM** | Spring Data JPA + Hibernate | 3.2.3 |
| **Seguridad** | Spring Security + JWT | 3.2.3 + 0.11.5 |
| **Utilidades** | Lombok | Latest |
| **Validación** | Jakarta Validation | Latest |
| **JSON Types** | Hibernate Types 60 | 2.21.1 |

### 📊 Modelo de Datos

#### Entidades Principales

```
┌──────────────────────────────────────────────────────────────┐
│                    MODELO DE DATOS                           │
└──────────────────────────────────────────────────────────────┘

User (Clase Base)
├── id, nombre, apellidos
├── email (único), password (BCrypt)
├── role (ADMIN, COLABORADOR, ESTUDIANTE)
└── fechaRegistro, enabled, accountNonExpired

├── Estudiante (extends User)
│   ├── fechaNacimiento, nacionalidad, genero, grado
│   ├── ──► Universidad
│   └── ──► Area
│
├── Colaborador (extends User)
│   ├── especialidad, cedula, edad
│   └── ──► Universidad
│
└── Admin (extends User)

Test
├── titulo, subtitulo, descripcion
├── area, rangoEstres, rangoEdad
├── jsonTest (JSONB - estructura flexible)
├── ──► Colaborador (creador)
└── ──► Universidad

EstudianteTest
├── ──► Estudiante
├── ──► Test
├── respuestas (JSON)
└── fechaRealizacion

Recomendacion
├── titulo, descripcion, tipo
├── ──► Universidad
├── ──► Area
└── ──► Colaborador

ResultadoEstudiante
├── ──► Estudiante
├── nivelEstres, puntuacion
└── fechaAnalisis

Universidad
└── nombre, codigo

Area
├── nombre, descripcion
└── ──► Universidad
```

### 🔐 Sistema de Roles y Permisos

| Rol | Descripción | Permisos Clave |
|-----|-------------|----------------|
| **ADMIN** | Administrador del sistema | Acceso completo, gestión de universidades, eliminación de recomendaciones |
| **COLABORADOR** | Profesional de salud/educación | Crear tests, crear/editar recomendaciones, ver resultados de su universidad |
| **ESTUDIANTE** | Usuario final | Realizar tests, ver sus resultados, ver recomendaciones, jugar juegos |

### 📡 Endpoints Principales de la API

<details>
<summary><b>🔐 Autenticación</b> (Click para expandir)</summary>

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| `POST` | `/api/v1/auth/login` | Autenticar usuario | ❌ Público |
| `POST` | `/api/v1/auth/register` | Registrar usuario genérico | ❌ Público |
| `POST` | `/api/v1/auth/register-estudiante` | Registrar estudiante completo | ❌ Público |
| `POST` | `/api/v1/auth/refresh` | Información sobre refresh tokens | ❌ Público |

</details>

<details>
<summary><b>📝 Tests</b> (Click para expandir)</summary>

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| `GET` | `/api/v1/tests` | Obtener todos los tests | ✅ Requerida |
| `GET` | `/api/v1/tests/{id}` | Obtener test por ID | ✅ Requerida |
| `POST` | `/api/v1/tests` | Crear nuevo test | ✅ Requerida |
| `PUT` | `/api/v1/tests/{id}` | Actualizar test | ✅ Requerida |
| `DELETE` | `/api/v1/tests/{id}` | Eliminar test | ✅ Requerida |
| `GET` | `/api/v1/tests/mi-universidad` | Tests de mi universidad | ✅ Estudiante |
| `GET` | `/api/v1/tests/universidad/{id}` | Tests por universidad | ✅ Requerida |

</details>

<details>
<summary><b>👥 Estudiantes</b> (Click para expandir)</summary>

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| `GET` | `/api/v1/estudiantes/me` | Perfil del estudiante autenticado | ✅ Estudiante |
| `PUT` | `/api/v1/estudiantes/me` | Actualizar perfil | ✅ Estudiante |
| `GET` | `/api/v1/estudiante-tests/me` | Mis tests realizados | ✅ Estudiante |
| `POST` | `/api/v1/estudiante-tests` | Registrar test realizado | ✅ Estudiante |

</details>

<details>
<summary><b>💡 Recomendaciones</b> (Click para expandir)</summary>

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| `GET` | `/api/v1/recomendaciones` | Obtener todas las recomendaciones | ✅ Requerida |
| `POST` | `/api/v1/recomendaciones` | Crear recomendación | ✅ Admin/Colaborador |
| `GET` | `/api/v1/recomendaciones/universidad/{id}` | Recomendaciones por universidad | ✅ Requerida |
| `GET` | `/api/v1/recomendaciones/area/{id}` | Recomendaciones por área | ✅ Requerida |
| `DELETE` | `/api/v1/recomendaciones/{id}` | Eliminar recomendación | ✅ Admin |

</details>

<details>
<summary><b>🏛️ Universidades y Áreas</b> (Click para expandir)</summary>

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| `GET` | `/api/v1/universidades` | Obtener todas las universidades | ❌ Público |
| `GET` | `/api/v1/areas` | Obtener todas las áreas | ❌ Público |
| `GET` | `/api/v1/areas/universidad/{id}` | Áreas por universidad | ❌ Público |

</details>

### 🔒 Seguridad

- **Autenticación**: JWT (JSON Web Tokens)
  - Token de acceso: 24 horas
  - Token de refresh: 7 días
  - Algoritmo: HS256
- **Encriptación**: BCrypt para contraseñas
- **CORS**: Configurado para frontend y producción
- **Autorización**: Basada en roles (ADMIN, COLABORADOR, ESTUDIANTE)

---

## 📱 Frontend - Aplicación React Native

### 🛠️ Stack Tecnológico

| Categoría | Tecnología | Versión |
|-----------|-----------|---------|
| **Framework** | React Native | 0.79.2 |
| **Runtime** | Expo | ~53.0.9 |
| **Lenguaje** | JavaScript | ES6+ |
| **Navegación** | React Navigation | 7.x |
| **Estado** | React Context API | Built-in |
| **HTTP Client** | Axios | 1.9.0 |
| **Almacenamiento** | AsyncStorage | 2.1.2 |
| **Gráficas** | react-native-chart-kit | 6.12.0 |
| **UI** | Expo Vector Icons | 14.1.0 |

### 📱 Pantallas Principales

<details>
<summary><b>🔐 Autenticación</b> (Click para expandir)</summary>

| Pantalla | Descripción | Navegación |
|----------|-------------|------------|
| **WelcomeScreen** | Pantalla de bienvenida inicial | Stack |
| **LoginScreen** | Inicio de sesión | Stack |
| **SignUpScreen** | Registro de nuevos usuarios | Stack |
| **RecoveryScreen** | Recuperación de cuenta por email | Stack |
| **ResetPasswordScreen** | Restablecimiento de contraseña | Stack |

</details>

<details>
<summary><b>🏠 Home y Navegación Principal</b> (Click para expandir)</summary>

| Pantalla | Descripción | Navegación |
|----------|-------------|------------|
| **HomeScreen** | Dashboard principal con acciones rápidas | Tab |
| **GraficasScreen** | Visualización de datos y resultados históricos | Tab |
| **TestScreen** | Lista de tests disponibles | Tab |
| **MenuLateral** | Drawer con opciones adicionales | Drawer |

</details>

<details>
<summary><b>🧪 Tests y Cuestionarios</b> (Click para expandir)</summary>

| Pantalla | Descripción | Navegación |
|----------|-------------|------------|
| **CuestionarioScreen** | Realización de tests de estrés | Stack |
| **TestsAlgoritmo** | Algoritmo de evaluación de resultados | Stack |

</details>

<details>
<summary><b>🎮 Juegos Cognitivos</b> (Click para expandir)</summary>

| Pantalla | Descripción | Navegación |
|----------|-------------|------------|
| **JuegosScreen** | Catálogo de juegos disponibles | - |
| **AlertaMental** | Juego de alerta mental | Stack |
| **TuDiaEnLaEscuela** | Juego interactivo educativo | Stack |

</details>

### 🎨 Características de la UI

- ✨ **Diseño Moderno**: Interfaz intuitiva y visualmente atractiva
- 🎯 **Navegación Fluida**: Stack, Drawer y Tab Navigation
- 📊 **Visualización de Datos**: Gráficas interactivas para seguimiento
- 🎮 **Gamificación**: Juegos para reducir estrés
- 📱 **Responsive**: Adaptado a diferentes tamaños de pantalla
- 🌈 **Temas Personalizados**: Colores y estilos consistentes
- 🔔 **Notificaciones**: Toast messages para feedback

### 🔤 Fuentes Utilizadas

- **Poppins**: Fuente principal (Regular, Bold, Medium)
- **Nunito**: Fuente secundaria
- **Calistoga**: Fuente decorativa
- **Titan One**: Fuente de títulos
- **Urbanist**: Fuente alternativa

---

## 🚀 Características

### ✨ Funcionalidades Clave

- 🔐 **Autenticación Segura**: Sistema de login con JWT y recuperación de contraseña
- 📊 **Tests de Estrés**: Evaluaciones psicológicas con algoritmos de análisis
- 📈 **Seguimiento Personalizado**: Historial de resultados y gráficas de progreso
- 💡 **Recomendaciones Inteligentes**: Sugerencias basadas en resultados
- 🎮 **Juegos Cognitivos**: Minijuegos para reducir estrés y mejorar bienestar
- 🏛️ **Multi-Universidad**: Soporte para múltiples instituciones
- 👥 **Roles Diferenciados**: Admin, Colaborador y Estudiante
- 📱 **App Móvil**: Experiencia nativa en iOS y Android
- 🎨 **UI/UX Moderna**: Interfaz intuitiva y visualmente atractiva
- 🔔 **Notificaciones**: Sistema de alertas y feedback

---

## 📋 Requisitos Previos

### Para el Backend

- ☕ **Java 17** o superior
- 🔧 **Maven 3.8+** (o usar Maven Wrapper incluido)
- 🗄️ **PostgreSQL** 12+ (local o remoto)
- 💻 **IDE** compatible con Java (IntelliJ IDEA, Eclipse, VS Code)

### Para el Frontend

- 📦 **Node.js** 18+ y npm/yarn
- 📱 **Expo CLI** (`npm install -g expo-cli`)
- 📲 **Expo Go** app en dispositivo móvil (iOS/Android) o emulador
- 💻 **Editor** de código (VS Code recomendado)

---

## ⚙️ Instalación

### 🔧 Backend - Spring Boot

<details>
<summary><b>Ver instrucciones detalladas</b></summary>

#### 1. Clonar y Navegar

```bash
git clone <url-del-repositorio>
cd vitaEdu/backend/Stress-api-springBoot/API-Stress
```

#### 2. Configurar Base de Datos

Editar `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/vita_edu
spring.datasource.username=tu_usuario
spring.datasource.password=tu_contraseña
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# JWT Configuration
application.security.jwt.secret-key=tu_secret_key_aqui
application.security.jwt.access-token-expiration=86400000
application.security.jwt.refresh-token-expiration=604800000

# Server Configuration
server.port=8081
```

#### 3. Compilar el Proyecto

```bash
# Windows
mvnw.cmd clean install

# Linux/Mac
./mvnw clean install
```

#### 4. Ejecutar la Aplicación

```bash
# Windows
mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw spring-boot:run
```

La API estará disponible en: `http://localhost:8081`

#### 5. Verificar Instalación

```bash
curl http://localhost:8081/api/v1/universidades
```

</details>

### 📱 Frontend - React Native

<details>
<summary><b>Ver instrucciones detalladas</b></summary>

#### 1. Navegar al Directorio

```bash
cd vitaEdu/frontend/StressAppReact/stress-react-native-app
```

#### 2. Instalar Dependencias

```bash
npm install
# o
yarn install
```

#### 3. Configurar API Backend

Editar `src/constants/config.js`:

```javascript
export const API_URL = 'http://localhost:8081/api/v1';
// o para producción:
// export const API_URL = 'https://tu-api-backend.com/api/v1';
```

#### 4. Iniciar la Aplicación

```bash
# Iniciar Expo
npx expo start

# Opciones adicionales:
npx expo start --android    # Solo Android
npx expo start --ios        # Solo iOS
npx expo start --web        # Versión web
```

#### 5. Ejecutar en Dispositivo

- **Opción 1**: Escanear el código QR con la app **Expo Go**
- **Opción 2**: Presionar `a` para Android Emulator o `i` para iOS Simulator

#### 6. Verificar Instalación

La app debería mostrar la pantalla de bienvenida (`WelcomeScreen`)

</details>

---

## 🐳 Docker (Backend)

### Construir la Imagen

```bash
cd backend/Stress-api-springBoot/API-Stress
docker build -t vitaedu-api:latest .
```

### Ejecutar el Contenedor

```bash
docker run -d \
  -p 8081:8081 \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://host:5432/db \
  -e SPRING_DATASOURCE_USERNAME=user \
  -e SPRING_DATASOURCE_PASSWORD=pass \
  -e APPLICATION_SECURITY_JWT_SECRET_KEY=tu_secret_key \
  --name vitaedu-api \
  vitaedu-api:latest
```

---

## 🧪 Testing

### Backend

```bash
cd backend/Stress-api-springBoot/API-Stress
mvnw test
```

### Frontend

```bash
cd frontend/StressAppReact/stress-react-native-app
npm test
```

---

## 📚 Documentación Adicional

- 📖 [Documentación Backend](./backend/Stress-api-springBoot/README.md) - Guía completa de la API
- 📖 [Documentación Frontend](./frontend/StressAppReact/README.md) - Guía de la app móvil
- 🔗 [Spring Boot Docs](https://spring.io/projects/spring-boot)
- 🔗 [React Native Docs](https://reactnative.dev/docs/getting-started)
- 🔗 [Expo Docs](https://docs.expo.dev/)

---

## 🌐 Despliegue

### Backend - Render.com

El backend está configurado para desplegarse en Render.com:

1. Conectar repositorio a Render
2. Configurar variables de entorno:
   - `SPRING_DATASOURCE_URL`
   - `SPRING_DATASOURCE_USERNAME`
   - `SPRING_DATASOURCE_PASSWORD`
   - `APPLICATION_SECURITY_JWT_SECRET_KEY`
   - `SPRING_PROFILES_ACTIVE=prod`
3. Configurar PostgreSQL en Render
4. Deploy automático desde `main`

### Frontend - Expo

Para generar builds de producción:

```bash
# Android APK
npx expo build:android

# iOS IPA
npx expo build:ios

# O usando EAS Build (recomendado)
npm install -g eas-cli
eas build:configure
eas build --platform android
eas build --platform ios
```

---

## 🤝 Contribución

Este proyecto forma parte del curso **2425-CA-003-VITAEDU**.

### Estructura de Commits

```
feat: Nueva funcionalidad
fix: Corrección de bugs
docs: Documentación
style: Formato de código
refactor: Refactorización
test: Tests
chore: Mantenimiento
```

---

## 📄 Licencia

Este proyecto es parte del sistema **VitaEdu** desarrollado para fines educativos.

---

## 👥 Equipo de Desarrollo

**Backend:**
- Spring Boot API Development
- JWT Authentication System
- PostgreSQL Database Design

**Frontend:**
- React Native Mobile App
- UI/UX Design
- Navigation Architecture

**Desarrollador Principal:**
- **Christian Uscanga Parra**
- 🔗 [GitHub](https://github.com/ChrisUscanga)

---

## 📞 Soporte

Para más información o soporte técnico, contactar al equipo de desarrollo del proyecto VitaEdu.

---

<div align="center">

### 🚀 ¡Comienza a gestionar el estrés académico de manera inteligente!

**Versión del Proyecto**: 1.0.0  
**Última actualización**: 2024

⭐ Si este proyecto te ha sido útil, ¡dale una estrella en GitHub!

</div>

