import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Switch, 
  StyleSheet, 
  ScrollView, 
  Alert, 
  TextInput,
  Dimensions 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { NotificationSettings } from '../types/weather';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

interface NotificationsProps {
  settings: NotificationSettings;
  onSettingsChange: (settings: NotificationSettings) => void;
  onClose: () => void;
}

const NotificationsComponent: React.FC<NotificationsProps> = ({ 
  settings, 
  onSettingsChange, 
  onClose 
}) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleToggle = (key: keyof NotificationSettings) => {
    const newSettings = {
      ...localSettings,
      [key]: !localSettings[key]
    };
    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const handleTempChange = (type: 'min' | 'max', value: string) => {
    const numValue = parseInt(value) || 0;
    const newSettings = {
      ...localSettings,
      [type === 'min' ? 'minTemp' : 'maxTemp']: numValue
    };
    
    if (newSettings.minTemp > newSettings.maxTemp) {
      Alert.alert('Error', 'La temperatura mínima no puede ser mayor que la máxima');
      return;
    }

    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  return (
    <LinearGradient
      colors={['#667EEA', '#764BA2']}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Configurar Notificaciones</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Ionicons name="notifications" size={24} color="#333" />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Notificaciones</Text>
                <Text style={styles.settingDescription}>Activar/desactivar todas las notificaciones</Text>
              </View>
            </View>
            <Switch
              value={localSettings.enabled}
              onValueChange={() => handleToggle('enabled')}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={localSettings.enabled ? '#667EEA' : '#f4f3f4'}
            />
          </View>
        </View>

        {localSettings.enabled && (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Alertas de Temperatura</Text>
              
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Ionicons name="thermometer" size={24} color="#333" />
                  <View style={styles.settingText}>
                    <Text style={styles.settingTitle}>Alertas de temperatura</Text>
                    <Text style={styles.settingDescription}>Notificarme cuando la temperatura sea extrema</Text>
                  </View>
                </View>
                <Switch
                  value={localSettings.temperatureAlerts}
                  onValueChange={() => handleToggle('temperatureAlerts')}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={localSettings.temperatureAlerts ? '#667EEA' : '#f4f3f4'}
                />
              </View>

              {localSettings.temperatureAlerts && (
                <View style={styles.tempInputs}>
                  <View style={styles.tempInput}>
                    <Text style={styles.tempLabel}>Temp. Mínima</Text>
                    <View style={styles.inputContainer}>
                      <TextInput
                        style={styles.input}
                        value={localSettings.minTemp.toString()}
                        onChangeText={(value) => handleTempChange('min', value)}
                        keyboardType="numeric"
                      />
                      <Text style={styles.tempUnit}>°C</Text>
                    </View>
                  </View>
                  <View style={styles.tempInput}>
                    <Text style={styles.tempLabel}>Temp. Máxima</Text>
                    <View style={styles.inputContainer}>
                      <TextInput
                        style={styles.input}
                        value={localSettings.maxTemp.toString()}
                        onChangeText={(value) => handleTempChange('max', value)}
                        keyboardType="numeric"
                      />
                      <Text style={styles.tempUnit}>°C</Text>
                    </View>
                  </View>
                </View>
              )}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Alertas Climáticas</Text>
              
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Ionicons name="rainy" size={24} color="#333" />
                  <View style={styles.settingText}>
                    <Text style={styles.settingTitle}>Alertas de lluvia</Text>
                    <Text style={styles.settingDescription}>Notificarme cuando haya probabilidad de lluvia</Text>
                  </View>
                </View>
                <Switch
                  value={localSettings.rainAlerts}
                  onValueChange={() => handleToggle('rainAlerts')}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={localSettings.rainAlerts ? '#667EEA' : '#f4f3f4'}
                />
              </View>

              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Ionicons name="thunderstorm" size={24} color="#333" />
                  <View style={styles.settingText}>
                    <Text style={styles.settingTitle}>Alertas de tormenta</Text>
                    <Text style={styles.settingDescription}>Notificarme cuando haya tormentas eléctricas</Text>
                  </View>
                </View>
                <Switch
                  value={localSettings.stormAlerts}
                  onValueChange={() => handleToggle('stormAlerts')}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={localSettings.stormAlerts ? '#667EEA' : '#f4f3f4'}
                />
              </View>
            </View>

            <View style={styles.section}>
              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Ionicons name="calendar" size={24} color="#333" />
                  <View style={styles.settingText}>
                    <Text style={styles.settingTitle}>Pronóstico diario</Text>
                    <Text style={styles.settingDescription}>Recibir pronóstico del día cada mañana</Text>
                  </View>
                </View>
                <Switch
                  value={localSettings.dailyForecast}
                  onValueChange={() => handleToggle('dailyForecast')}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={localSettings.dailyForecast ? '#667EEA' : '#f4f3f4'}
                />
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </LinearGradient>
  );
};

// Agregar TouchableOpacity al import
import { TouchableOpacity } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 15,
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
  scrollView: {
    flex: 1,
    padding: 20,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 10,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  settingDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  tempInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  tempInput: {
    flex: 1,
    marginHorizontal: 5,
  },
  tempLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    padding: 8,
    fontSize: 16,
  },
  tempUnit: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
});

export default NotificationsComponent;