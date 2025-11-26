# Componentes Reutilizables

## TestCard

Componente reutilizable para mostrar cards de tests con diseño optimizado y funcionalidad completa.

### Props

- `test` (Object): Objeto con los datos del test
  - `titulo` (string): Título del test
  - `descripcion` (string): Descripción del test
  - `icon` (string): Nombre del ícono (opcional)
  - `gradient` (array): Colores del gradiente (opcional)
  - `isNew` (boolean): Si el test es nuevo
- `onPress` (function): Función que se ejecuta al presionar el botón
- `isActive` (boolean): Si la card está activa (para efectos visuales)
- `isCompleted` (boolean): Si el test ya fue completado
- `isLoading` (boolean): Si está cargando el test

### Características

- Diseño con gradiente personalizable
- Badge "NUEVO" para tests nuevos
- Badge "Realizado" para tests completados
- Estado de loading con indicador
- Animaciones suaves
- Optimizado con React.memo

### Uso

```jsx
import TestCard from '../components/TestCard';

<TestCard
  test={testData}
  onPress={() => handleTestPress(testData)}
  isActive={activeSlide === index}
  isCompleted={testRealizado}
  isLoading={loadingTest}
/>
```

## PaginationDots

Componente reutilizable para mostrar puntos de paginación.

### Props

- `totalItems` (number): Número total de elementos
- `activeIndex` (number): Índice del elemento activo
- `dotStyle` (object): Estilos personalizados para los puntos
- `activeDotStyle` (object): Estilos personalizados para el punto activo

### Características

- Optimizado con React.memo
- Estilos personalizables
- Animación suave del punto activo

### Uso

```jsx
import PaginationDots from '../components/PaginationDots';

<PaginationDots
  totalItems={tests.length}
  activeIndex={activeSlide}
/>
```

## Hooks

### useTestLoading

Hook personalizado para manejar estados de loading de tests.

#### Retorna

- `loadingTest` (boolean): Estado de loading para un test individual
- `loadingTests` (boolean): Estado de loading para múltiples tests
- `startTestLoading` (function): Función para iniciar loading de test
- `stopTestLoading` (function): Función para detener loading de test
- `startTestsLoading` (function): Función para iniciar loading de tests
- `stopTestsLoading` (function): Función para detener loading de tests

#### Uso

```jsx
import { useTestLoading } from '../hooks/useTestLoading';

const { loadingTest, startTestLoading, stopTestLoading } = useTestLoading();
``` 