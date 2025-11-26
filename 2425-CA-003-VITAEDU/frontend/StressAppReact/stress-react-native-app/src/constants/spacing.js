import { Platform, StatusBar } from 'react-native';

export const SPACING = {
  // Espaciado para headers
  HEADER_PADDING_TOP: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight + 30,
  HEADER_HEIGHT: Platform.OS === 'ios' ? 120 : 100,
  
  // Espaciado para drawer
  DRAWER_PADDING_TOP: Platform.OS === 'ios' ? 70 : StatusBar.currentHeight + 30,
  
  // Espaciado para botones de menú
  MENU_BUTTON_MARGIN_TOP: Platform.OS === 'ios' ? 30 : 20,
  
  // Espaciado para secciones
  SECTION_MARGIN_TOP: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight + 30,
  
  // Espaciado general
  PADDING_HORIZONTAL: 50,
  PADDING_VERTICAL: 30,
}; 