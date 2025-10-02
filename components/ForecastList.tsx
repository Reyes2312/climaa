import React from 'react';
import { View, Text, FlatList, StyleSheet, Dimensions } from 'react-native';
import { ForecastData } from '../types/weather';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;
const isSmallDevice = width < 350;

interface ForecastListProps {
  forecastData: ForecastData;
}

const ForecastList: React.FC<ForecastListProps> = ({ forecastData }) => {
  if (!forecastData || !forecastData.list) return null;

  const dailyForecast = forecastData.list.filter((item, index) => index % 8 === 0);

  const renderForecastItem = ({ item }: { item: any }) => {
    const date = new Date(item.dt * 1000);
    const day = date.toLocaleDateString('es-ES', { 
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
    const temperature = Math.round(item.main.temp);

    return (
      <View style={styles.forecastItem}>
        <Text style={styles.forecastDay}>
          {day.split(' ')[0]}
        </Text>
        <Text style={styles.forecastDate}>
          {day.split(' ').slice(1).join(' ')}
        </Text>
        <Text style={styles.forecastTemp}>{temperature}°C</Text>
        <Text style={styles.forecastDescription} numberOfLines={2}>
          {item.weather[0].description}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.forecastContainer}>
      <Text style={styles.forecastTitle}>Pronóstico para 5 Días</Text>
      <FlatList
        data={dailyForecast}
        renderItem={renderForecastItem}
        keyExtractor={(item) => item.dt.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.forecastList}
        snapToInterval={isTablet ? 160 : 120}
        decelerationRate="fast"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  forecastContainer: {
    backgroundColor: 'white',
    borderRadius: isTablet ? 28 : 20,
    padding: isTablet ? 24 : 16,
    marginBottom: isTablet ? 24 : 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
  forecastTitle: {
    fontSize: isTablet ? 22 : 18,
    fontWeight: 'bold',
    marginBottom: isTablet ? 20 : 15,
    color: '#1E293B',
    textAlign: 'center',
  },
  forecastList: {
    paddingHorizontal: isTablet ? 8 : 4,
  },
  forecastItem: {
    alignItems: 'center',
    marginHorizontal: isTablet ? 12 : 8,
    padding: isTablet ? 20 : 15,
    backgroundColor: '#F8FAFC',
    borderRadius: isTablet ? 20 : 15,
    minWidth: isTablet ? 140 : 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  forecastDay: {
    fontSize: isTablet ? 16 : 14,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 2,
    textAlign: 'center',
  },
  forecastDate: {
    fontSize: isTablet ? 12 : 10,
    color: '#64748B',
    marginBottom: isTablet ? 8 : 6,
    textAlign: 'center',
  },
  forecastTemp: {
    fontSize: isTablet ? 20 : 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: isTablet ? 8 : 6,
  },
  forecastDescription: {
    fontSize: isTablet ? 12 : 10,
    color: '#475569',
    textAlign: 'center',
    textTransform: 'capitalize',
    lineHeight: isTablet ? 16 : 14,
    minHeight: isTablet ? 32 : 28,
  },
});

export default ForecastList;