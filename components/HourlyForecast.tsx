import React from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { HourlyForecast } from '../types/weather';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

interface HourlyForecastProps {
  forecast: HourlyForecast[];
}

const HourlyForecastComponent: React.FC<HourlyForecastProps> = ({ forecast }) => {
  if (!forecast || forecast.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pronóstico por Horas</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {forecast.map((hour, index) => (
          <View key={index} style={styles.hourItem}>
            <Text style={styles.time}>{hour.time}</Text>
            <Text style={styles.temp}>{hour.temp}°</Text>
            <Text style={styles.precipitation}>
              💧 {hour.precipitation}%
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: isTablet ? 20 : 15,
    marginBottom: isTablet ? 20 : 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: isTablet ? 20 : 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: isTablet ? 20 : 15,
    textAlign: 'center',
  },
  scrollContent: {
    paddingHorizontal: 4,
  },
  hourItem: {
    alignItems: 'center',
    marginHorizontal: isTablet ? 12 : 8,
    padding: isTablet ? 16 : 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    minWidth: isTablet ? 90 : 70,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  time: {
    fontSize: isTablet ? 14 : 12,
    color: '#475569',
    marginBottom: 6,
    fontWeight: '600',
  },
  temp: {
    fontSize: isTablet ? 20 : 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  precipitation: {
    fontSize: isTablet ? 12 : 10,
    color: '#38BDF8',
    fontWeight: '500',
  },
});

export default HourlyForecastComponent;