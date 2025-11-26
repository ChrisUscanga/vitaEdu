import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import fonts from '../../../constants/fonts';

const resumen = `
Conocer los términos y condiciones es fundamental para proteger tus derechos y saber cómo Vita Edu maneja tu información, tus datos personales y tu experiencia en la app. Lee cuidadosamente para usar la plataforma de manera segura y responsable.`;

export default function TerminosScreen() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <View style={styles.container}>
      {/* Header con título y botón de información */}
      <View style={styles.header}>
        <Text style={styles.title}>Términos y Condiciones</Text>
        <TouchableOpacity style={styles.infoButton} onPress={() => setShowInfo(true)}>
          <Ionicons name="information-circle-outline" size={26} color="#38b2ac" />
        </TouchableOpacity>
      </View>

      {/* Modal de resumen */}
      <Modal visible={showInfo} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Ionicons name="information-circle" size={40} color="#38b2ac" style={{ alignSelf: 'center', marginBottom: 10 }} />
            <Text style={styles.modalTitle}>¿Por qué es importante?</Text>
            <Text style={styles.modalText}>{resumen}</Text>
            <TouchableOpacity style={styles.closeButton} onPress={() => setShowInfo(false)}>
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>1. Aceptación de los Términos</Text>
        <Text style={styles.sectionText}>
          Al utilizar Vita Edu, aceptas estos términos y condiciones. Si no estás de acuerdo, por favor no utilices la aplicación.
        </Text>

        <Text style={styles.sectionTitle}>2. Uso de la Plataforma</Text>
        <Text style={styles.sectionText}>
          Vita Edu está diseñada para apoyar tu bienestar y aprendizaje. No debes usar la app para fines ilícitos, ofensivos o que perjudiquen a otros usuarios.
        </Text>

        <Text style={styles.sectionTitle}>3. Privacidad y Datos</Text>
        <Text style={styles.sectionText}>
          Nos comprometemos a proteger tu privacidad. Tus datos personales serán tratados conforme a nuestra Política de Privacidad. Nunca compartiremos tu información sin tu consentimiento.
        </Text>

        <Text style={styles.sectionTitle}>4. Responsabilidad del Usuario</Text>
        <Text style={styles.sectionText}>
          Eres responsable de la veracidad de la información que proporciones y del uso adecuado de la app. Reporta cualquier uso indebido o sospechoso.
        </Text>

        <Text style={styles.sectionTitle}>5. Modificaciones</Text>
        <Text style={styles.sectionText}>
          Vita Edu puede actualizar estos términos en cualquier momento. Te notificaremos sobre cambios importantes. El uso continuado implica aceptación de los nuevos términos.
        </Text>

        <Text style={styles.sectionTitle}>6. Contacto</Text>
        <Text style={styles.sectionText}>
          Si tienes dudas sobre estos términos, contáctanos a soporte@vitaedu.com.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 20,
    fontFamily: fonts.semiBold,
    color: '#222',
    flex: 1,
  },
  infoButton: {
    marginLeft: 12,
    padding: 4,
  },
  scroll: {
    paddingHorizontal: 22,
    paddingTop: 18,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: '#222',
    marginTop: 18,
    marginBottom: 6,
  },
  sectionText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: '#666',
    lineHeight: 21,
    marginBottom: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 28,
    width: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 17,
    fontFamily: fonts.semiBold,
    color: '#222',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: '#444',
    marginBottom: 18,
    textAlign: 'center',
  },
  closeButton: {
    backgroundColor: '#38b2ac',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 18,
    alignSelf: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontFamily: fonts.medium,
    fontSize: 14,
  },
}); 