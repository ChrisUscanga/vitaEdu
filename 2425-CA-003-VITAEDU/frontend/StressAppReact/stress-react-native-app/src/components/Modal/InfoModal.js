import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const InfoModal = ({ visible, onClose, items }) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.modalOverlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Niveles de Estrés</Text>
          <View style={styles.modalDivider} />
          
          {items.map((item, index) => (
            <View key={index} style={styles.infoItem}>
              <View style={[styles.infoColor, { backgroundColor: item.color }]} />
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLevel}>{item.title}</Text>
                <Text style={styles.infoRange}>{item.range}</Text>
              </View>
            </View>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    width: '80%',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
    color: '#1a1a1a',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginBottom: 20,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  infoColor: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 15,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLevel: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#333',
  },
  infoRange: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    marginTop: 2,
  },
});

export default InfoModal;