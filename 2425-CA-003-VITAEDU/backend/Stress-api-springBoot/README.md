# API REST Voice Agent - Sistema de Gestión de Estrés Académico

## 📋 Descripción del Proyecto

API REST desarrollada en Spring Boot para la gestión de tests de estrés académico dirigidos a estudiantes universitarios. El sistema permite a colaboradores y administradores crear y gestionar tests de estrés, mientras que los estudiantes pueden realizarlos y recibir recomendaciones personalizadas basadas en sus resultados.

## 🎯 Propósito y Utilidad

Este proyecto forma parte del sistema **VitaEdu** y tiene como objetivo:

- **Evaluación de Estrés**: Permitir a estudiantes universitarios realizar tests de estrés académico
- **Gestión de Tests**: Colaboradores y administradores pueden crear, editar y gestionar tests personalizados
- **Recomendaciones Personalizadas**: Generar recomendaciones basadas en los resultados de los tests
- **Seguimiento de Resultados**: Almacenar y analizar los resultados de los estudiantes
- **Gestión Multi-Universidad**: Soporte para múltiples universidades y áreas académicas

## 🛠️ Tecnologías y Versiones

### Framework y Lenguaje
- **Spring Boot**: `3.2.3`
- **Java**: `17`
- **Maven**: Gestor de dependencias

### Dependencias Principales

| Dependencia | Versión | Propósito |
|------------|---------|-----------|
| `spring-boot-starter-web` | 3.2.3 | API REST |
| `spring-boot-starter-security` | 3.2.3 | Autenticación y autorización |
| `spring-boot-starter-data-jpa` | 3.2.3 | Persistencia de datos |
| `postgresql` | Runtime | Base de datos PostgreSQL |
| `jjwt-api` | `0.11.5` | JWT para autenticación |
| `jjwt-impl` | `0.11.5` | Implementación JWT |
| `jjwt-jackson` | `0.11.5` | Serialización JSON para JWT |
| `lombok` | Latest | Reducción de código boilerplate |
| `hibernate-types-60` | `2.21.1` | Soporte para tipos JSON en Hibernate |
| `jakarta.validation-api` | Latest | Validación de datos |
| `spring-boot-devtools` | Runtime | Herramientas de desarrollo |

## 📁 Estructura del Proyecto

```
API-Stress/
├── src/
│   ├── main/
│   │   ├── java/com/voice/
│   │   │   ├── ApiRestVoiceAgentApplication.java    # Clase principal
│   │   │   ├── config/                               # Configuraciones
│   │   │   │   ├── CorsConfig.java                   # Configuración CORS
│   │   │   │   └── SecurityConfig.java               # Configuración de seguridad
│   │   │   ├── controller/                           # Controladores REST (11 archivos)
│   │   │   │   ├── AreaController.java
│   │   │   │   ├── AuthController.java
│   │   │   │   ├── ColaboradorController.java
│   │   │   │   ├── EstudianteController.java
│   │   │   │   ├── EstudianteTestController.java
│   │   │   │   ├── RecomendacionController.java
│   │   │   │   ├── ResultadoEstudianteController.java
│   │   │   │   ├── StudentController.java
│   │   │   │   ├── TestController.java
│   │   │   │   ├── UniversidadController.java
│   │   │   │   └── UserController.java
│   │   │   ├── dto/                                  # Data Transfer Objects (15 archivos)
│   │   │   │   ├── AuthResponse.java
│   │   │   │   ├── ColaboradorRegistroDTO.java
│   │   │   │   ├── EstudiantePerfilDTO.java
│   │   │   │   ├── EstudianteRegistroDTO.java
│   │   │   │   ├── EstudianteTestDTO.java
│   │   │   │   ├── LoginRequest.java
│   │   │   │   ├── RecomendacionDTO.java
│   │   │   │   ├── RegisterRequest.java
│   │   │   │   ├── Response.java
│   │   │   │   ├── ResultadoEstudianteDTO.java
│   │   │   │   ├── StudentRegistrationDTO.java
│   │   │   │   ├── TestDTO.java
│   │   │   │   ├── UserAuthDTO.java
│   │   │   │   ├── UserDetailsDTO.java
│   │   │   │   └── UserDTO.java
│   │   │   ├── exception/                            # Manejo de excepciones (8 archivos)
│   │   │   │   ├── BadRequestException.java
│   │   │   │   ├── ConflictException.java
│   │   │   │   ├── DatabaseException.java
│   │   │   │   ├── ExistsException.java
│   │   │   │   ├── ForbiddenException.java
│   │   │   │   ├── InternalServerErrorException.java
│   │   │   │   ├── NotFoundException.java
│   │   │   │   └── ResourceNotFoundException.java
│   │   │   ├── model/                                # Entidades JPA (17 archivos)
│   │   │   │   ├── Admin.java
│   │   │   │   ├── Area.java
│   │   │   │   ├── Colaborador.java
│   │   │   │   ├── Estudiante.java
│   │   │   │   ├── EstudianteTabla.java
│   │   │   │   ├── EstudianteTest.java
│   │   │   │   ├── JsonConverter.java
│   │   │   │   ├── Notificacion.java
│   │   │   │   ├── Recomendacion.java
│   │   │   │   ├── ResultadoEstudiante.java
│   │   │   │   ├── Role.java                         # Enum de roles
│   │   │   │   ├── Test.java
│   │   │   │   ├── Universidad.java
│   │   │   │   ├── User.java                         # Clase base de usuarios
│   │   │   │   ├── token/
│   │   │   │   │   ├── Token.java
│   │   │   │   │   └── TokenType.java
│   │   │   │   └── user/
│   │   │   │       └── RoleEnum.java
│   │   │   ├── repository/                           # Repositorios JPA (13 archivos)
│   │   │   │   ├── AdminRepository.java
│   │   │   │   ├── AreaRepository.java
│   │   │   │   ├── ColaboradorRepository.java
│   │   │   │   ├── EstudianteRepository.java
│   │   │   │   ├── EstudianteTablaRepository.java
│   │   │   │   ├── EstudianteTestRepository.java
│   │   │   │   ├── NotificacionRepository.java
│   │   │   │   ├── RecomendacionRepository.java
│   │   │   │   ├── ResultadoEstudianteRepository.java
│   │   │   │   ├── TestRepository.java
│   │   │   │   ├── TokenRepository.java
│   │   │   │   ├── UniversidadRepository.java
│   │   │   │   └── UserRepository.java
│   │   │   ├── security/                             # Seguridad y JWT (3 archivos)
│   │   │   │   ├── CustomUserDetails.java
│   │   │   │   ├── JwtAuthenticationFilter.java
│   │   │   │   └── JwtService.java
│   │   │   └── service/                              # Lógica de negocio (9 archivos)
│   │   │       ├── AuthService.java
│   │   │       ├── CustomUserDetailsService.java
│   │   │       ├── EstudiantePerfilService.java
│   │   │       ├── EstudianteTestService.java
│   │   │       ├── RecomendacionService.java
│   │   │       ├── ResultadoEstudianteService.java
│   │   │       ├── StudentService.java
│   │   │       ├── TestService.java
│   │   │       └── user/
│   │   │           └── UserService.java
│   │   └── resources/
│   │       ├── application.properties                # Configuración principal
│   │       └── application-dev.properties            # Configuración desarrollo
│   └── test/
│       └── java/com/voice/
│           └── ApiRestVoiceAgentApplicationTests.java
├── Dockerfile                                         # Configuración Docker
├── pom.xml                                           # Configuración Maven
├── mvnw                                              # Maven Wrapper (Unix)
└── mvnw.cmd                                          # Maven Wrapper (Windows)
```

## 👥 Roles y Permisos

El sistema implementa un modelo de roles basado en herencia de entidades. Todos los usuarios extienden de la clase base `User` y se diferencian mediante el campo `user_type` (discriminador).

### Roles Disponibles

#### 1. **ADMIN** (Administrador)
- **Acceso completo** al sistema
- Puede gestionar todos los recursos
- Único rol que puede eliminar recomendaciones
- Gestiona universidades, áreas y usuarios

#### 2. **COLABORADOR** (Colaborador)
- Puede crear y gestionar tests
- Puede crear y editar recomendaciones
- Asociado a una universidad específica
- Puede ver resultados de estudiantes de su universidad
- Campos adicionales: `especialidad`, `cedula`, `edad`

#### 3. **ESTUDIANTE** (Estudiante)
- Puede realizar tests de estrés
- Puede ver sus propios resultados
- Puede ver recomendaciones
- Asociado a una universidad y área académica
- Campos adicionales: `fechaNacimiento`, `nacionalidad`, `genero`, `grado`

### Matriz de Permisos por Endpoint

| Endpoint | ADMIN | COLABORADOR | ESTUDIANTE | Público |
|----------|-------|-------------|------------|---------|
| `/api/v1/auth/login` | ✅ | ✅ | ✅ | ✅ |
| `/api/v1/auth/register` | ✅ | ✅ | ✅ | ✅ |
| `/api/v1/estudiantes/register` | ✅ | ✅ | ✅ | ✅ |
| `/api/v1/colaboradores/register` | ✅ | ✅ | ✅ | ✅ |
| `/api/v1/tests` (GET) | ✅ | ✅ | ✅ | ❌ |
| `/api/v1/tests` (POST) | ✅ | ✅ | ✅ | ❌ |
| `/api/v1/tests/{id}` (PUT/DELETE) | ✅ | ✅ | ✅ | ❌ |
| `/api/v1/recomendaciones` (GET) | ✅ | ✅ | ✅ | ❌ |
| `/api/v1/recomendaciones` (POST) | ✅ | ✅ | ❌ | ❌ |
| `/api/v1/recomendaciones/{id}` (DELETE) | ✅ | ❌ | ❌ | ❌ |
| `/api/v1/estudiante-tests/me` | ✅ | ✅ | ✅ | ❌ |
| `/api/v1/universidades` | ✅ | ✅ | ✅ | ✅ |
| `/api/v1/areas` | ✅ | ✅ | ✅ | ✅ |

## 🔐 Seguridad

### Autenticación JWT
- **Algoritmo**: HS256
- **Token de acceso**: Expiración de 24 horas (86400000 ms)
- **Token de refresh**: Expiración de 7 días (604800000 ms)
- **Secret Key**: Configurada en `application.properties`

### Configuración de Seguridad
- **CORS**: Habilitado para `http://localhost:4200` y producción
- **CSRF**: Deshabilitado (API REST stateless)
- **Sesiones**: Stateless (JWT)
- **Encriptación de contraseñas**: BCrypt

### Endpoints Públicos (Sin autenticación)
- `/api/v1/users/login`
- `/api/v1/users/login/colaboradores`
- `/api/v1/auth/login`
- `/api/v1/students/login`
- `/api/v1/users/register`
- `/api/v1/estudiantes/register`
- `/api/v1/colaboradores/register`
- `/api/v1/colaboradores/by-email`
- `/api/v1/users/check-email`
- `/api/v1/universidades` (GET)
- `/api/v1/areas` (GET)

## 🗄️ Base de Datos

### Configuración
- **Motor**: PostgreSQL
- **Host**: Render (Producción)
- **DDL Auto**: `update` (actualiza esquema automáticamente)
- **Dialecto**: PostgreSQL
- **Mostrar SQL**: Habilitado en desarrollo

### Modelo de Datos Principal

#### Entidades Principales

1. **User** (Clase base)
   - `id`, `nombre`, `apellidoPaterno`, `apellidoMaterno`
   - `email` (único), `password` (encriptado)
   - `role` (ADMIN, COLABORADOR, ESTUDIANTE)
   - `fechaRegistro`, `enabled`, `accountNonExpired`, etc.

2. **Estudiante** (extiende User)
   - `fechaNacimiento`, `nacionalidad`, `genero`, `grado`
   - Relación: `Universidad`, `Area`

3. **Colaborador** (extiende User)
   - `especialidad`, `cedula`, `edad`
   - Relación: `Universidad`

4. **Admin** (extiende User)
   - Sin campos adicionales

5. **Test**
   - `titulo`, `subtitulo`, `descripcion`
   - `area`, `rangoEstres`, `rangoEdad`
   - `jsonTest` (JSON almacenado como tipo JSONB)
   - Relación: `Colaborador`, `Universidad`

6. **EstudianteTest**
   - Relación entre `Estudiante` y `Test`
   - Almacena respuestas y resultados

7. **Recomendacion**
   - Recomendaciones basadas en resultados de tests
   - Relación: `Universidad`, `Area`, `Colaborador`

8. **ResultadoEstudiante**
   - Resultados procesados de los tests realizados

9. **Universidad**
   - Información de universidades

10. **Area**
    - Áreas académicas por universidad

## 🚀 Instalación y Configuración

### Requisitos Previos
- Java 17 o superior
- Maven 3.8+ (o usar Maven Wrapper incluido)
- PostgreSQL (local o remoto)
- IDE compatible con Java (IntelliJ IDEA, Eclipse, VS Code)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd API-Stress
```

2. **Configurar Base de Datos**

Editar `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/vita_edu
spring.datasource.username=tu_usuario
spring.datasource.password=tu_contraseña
```

3. **Compilar el proyecto**
```bash
# Windows
mvnw.cmd clean install

# Linux/Mac
./mvnw clean install
```

4. **Ejecutar la aplicación**
```bash
# Windows
mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw spring-boot:run
```

La aplicación estará disponible en: `http://localhost:8081`

### Configuración de Perfiles

- **Desarrollo**: `spring.profiles.active=dev`
- **Producción**: `spring.profiles.active=prod` (en Docker)

## 🐳 Docker

### Construcción de la Imagen

```bash
docker build -t api-stress:latest .
```

### Ejecución con Docker

```bash
docker run -p 8081:8081 \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://host:5432/db \
  -e SPRING_DATASOURCE_USERNAME=user \
  -e SPRING_DATASOURCE_PASSWORD=pass \
  api-stress:latest
```

### Características del Dockerfile
- **Multi-stage build**: Optimización de tamaño
- **Base image**: `eclipse-temurin:17-jre-jammy`
- **Usuario no root**: Ejecuta como usuario `spring` (seguridad)
- **Puerto configurable**: Variable de entorno `PORT`
- **Optimización JVM**: `-XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0`

## 📡 Endpoints Principales

### Autenticación

#### POST `/api/v1/auth/login`
Autentica un usuario y devuelve un token JWT.

**Request:**
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "nombre": "Juan",
    "email": "usuario@ejemplo.com",
    "role": "ESTUDIANTE"
  }
}
```

#### POST `/api/v1/auth/register`
Registra un nuevo usuario.

#### POST `/api/v1/auth/register-estudiante`
Registra un nuevo estudiante con información completa.

### Tests

#### GET `/api/v1/tests`
Obtiene todos los tests disponibles (requiere autenticación).

#### GET `/api/v1/tests/{id}`
Obtiene un test específico por ID.

#### POST `/api/v1/tests`
Crea un nuevo test (ADMIN, COLABORADOR, ESTUDIANTE).

**Request:**
```json
{
  "titulo": "Test de Estrés Académico",
  "subtitulo": "Evaluación inicial",
  "descripcion": "Test para evaluar niveles de estrés",
  "area": "Psicología",
  "rangoEstres": "Bajo-Medio-Alto",
  "rangoEdad": "18-25",
  "jsonTest": {
    "preguntas": [...]
  },
  "idUniversidad": 1,
  "idColaborador": 1
}
```

#### GET `/api/v1/tests/mi-universidad`
Obtiene tests de la universidad del estudiante autenticado (solo ESTUDIANTE).

#### GET `/api/v1/tests/universidad/{universidadId}`
Obtiene tests filtrados por universidad.

### Estudiantes y Tests

#### GET `/api/v1/estudiante-tests/me`
Obtiene los tests realizados por el estudiante autenticado.

#### POST `/api/v1/estudiante-tests`
Registra que un estudiante realizó un test.

### Recomendaciones

#### GET `/api/v1/recomendaciones`
Obtiene todas las recomendaciones disponibles.

#### POST `/api/v1/recomendaciones`
Crea una nueva recomendación (ADMIN, COLABORADOR).

#### GET `/api/v1/recomendaciones/universidad/{universidadId}`
Obtiene recomendaciones filtradas por universidad.

#### GET `/api/v1/recomendaciones/area/{areaId}`
Obtiene recomendaciones filtradas por área.

### Universidades y Áreas

#### GET `/api/v1/universidades`
Obtiene todas las universidades (público).

#### GET `/api/v1/areas`
Obtiene todas las áreas (público).

#### GET `/api/v1/areas/universidad/{universidadId}`
Obtiene áreas de una universidad específica.

## 🔧 Configuración Avanzada

### Variables de Entorno

Puedes sobrescribir configuraciones usando variables de entorno:

```bash
export SPRING_DATASOURCE_URL=jdbc:postgresql://host:5432/db
export SPRING_DATASOURCE_USERNAME=user
export SPRING_DATASOURCE_PASSWORD=pass
export APPLICATION_SECURITY_JWT_SECRET_KEY=tu_secret_key
export SERVER_PORT=8081
```

### JWT Secret Key

Para generar una nueva secret key para JWT:

```bash
# Usando OpenSSL
openssl rand -base64 32
```

Actualizar en `application.properties`:
```properties
application.security.jwt.secret-key=tu_nueva_secret_key_generada
```

## 🧪 Testing

Ejecutar tests:
```bash
mvnw test
```

## 📝 Notas de Desarrollo

### Estructura de Herencia de Usuarios
El sistema utiliza herencia de tabla única (`SINGLE_TABLE`) para los usuarios:
- Todos los usuarios se almacenan en la tabla `users`
- El campo `user_type` discrimina el tipo (ADMIN, COLABORADOR, ESTUDIANTE)
- Cada subtipo puede tener campos adicionales específicos

### Almacenamiento JSON
Los tests utilizan el tipo `json` de PostgreSQL para almacenar estructuras JSON complejas:
- Usa `hibernate-types-60` para mapeo
- Permite flexibilidad en la estructura de preguntas y respuestas

### Manejo de Excepciones
El sistema implementa excepciones personalizadas:
- `NotFoundException`: Recurso no encontrado (404)
- `BadRequestException`: Solicitud inválida (400)
- `ForbiddenException`: Acceso denegado (403)
- `ConflictException`: Conflicto de datos (409)
- `DatabaseException`: Error de base de datos (500)

## 🌐 Despliegue

### Render.com
El proyecto está configurado para desplegarse en Render.com:
- Base de datos PostgreSQL en Render
- Aplicación Spring Boot en Render
- CORS configurado para producción

### Variables de Entorno en Producción
Asegúrate de configurar:
- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `SPRING_DATASOURCE_PASSWORD`
- `APPLICATION_SECURITY_JWT_SECRET_KEY`
- `SPRING_PROFILES_ACTIVE=prod`

## 📄 Licencia

Este proyecto es parte del sistema VitaEdu.

## 👥 Contribuidores

Proyecto desarrollado para el curso 2425-CA-003-VITAEDU.

## 📞 Soporte

Para más información o soporte, contactar al equipo de desarrollo.

---

**Versión del Proyecto**: 0.0.1-SNAPSHOT  
**Última actualización**: 2024

