import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AlertsProps {
  onClose: () => void;
}

const Alerts: React.FC<AlertsProps> = ({ onClose }) => {
  // Aquí podrías recibir alertas reales como props o desde contexto/estado global
  // Por ahora, mostramos un ejemplo de interfaz vacía
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Alertas</Text>
        <View style={styles.placeholder} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Ionicons name="notifications-off" size={64} color="#94A3B8" style={{ alignSelf: 'center', marginTop: 40 }} />
        <Text style={styles.noAlertsText}>No tienes alertas activas en este momento.</Text>
        <Text style={styles.infoText}>Aquí aparecerán las alertas importantes sobre el clima, como lluvias, tormentas o temperaturas extremas.</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: '#667EEA',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
  },
  backButton: {
    padding: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    flex: 1,
  },
  placeholder: {
    width: 34,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  noAlertsText: {
    fontSize: 18,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 24,
    fontWeight: 'bold',
  },
  infoText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 12,
  },
});

export default Alerts;
