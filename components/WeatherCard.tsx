import React from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity, 
  Animated,
  Dimensions 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { WeatherData } from '../types/weather';
import { getWeatherConfig } from '../utils/weatherUtils';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;
const isSmallDevice = width < 350;

interface WeatherCardProps {
  weatherData: WeatherData;
  city: string;
  onExpand: () => void;
  expanded: boolean;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weatherData, city, onExpand, expanded }) => {
  const { main, weather, wind, sys } = weatherData;
  const weatherConfig = getWeatherConfig(weather[0].icon);
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;

  const sunrise = new Date(sys.sunrise * 1000).toLocaleTimeString('es-ES', { 
    hour: '2-digit', minute: '2-digit' 
  });
  const sunset = new Date(sys.sunset * 1000).toLocaleTimeString('es-ES', { 
    hour: '2-digit', minute: '2-digit' 
  });

  return (
    <LinearGradient
      colors={weatherConfig.gradient}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <View style={styles.locationInfo}>
          <Ionicons name="location" size={isTablet ? 20 : 16} color="rgba(255,255,255,0.9)" />
          <Text style={styles.city} numberOfLines={1}>{city}</Text>
        </View>
        <TouchableOpacity 
          onPress={onExpand} 
          style={styles.expandButton}
          accessibilityLabel={expanded ? "Contraer detalles" : "Expandir detalles"}
        >
          <Ionicons 
            name={expanded ? 'chevron-up' : 'chevron-down'} 
            size={isTablet ? 28 : 24} 
            color="white" 
          />
        </TouchableOpacity>
      </View>

      <View style={styles.mainInfo}>
        <View style={styles.temperatureContainer}>
          <Text style={styles.temperature}>{Math.round(main.temp)}°</Text>
          <Text style={styles.weatherDescription}>
            {weather[0].description.charAt(0).toUpperCase() + weather[0].description.slice(1)}
          </Text>
          <View style={styles.feelsLike}>
            <Ionicons name="thermometer-outline" size={isTablet ? 18 : 14} color="white" />
            <Text style={styles.feelsLikeText}>
              Sensación térmica: {Math.round(main.feels_like)}°C
            </Text>
          </View>
        </View>
        
        <Image 
          source={{ uri: iconUrl }} 
          style={styles.weatherIcon}
          resizeMode="contain"
        />
      </View>

      <View style={styles.quickStats}>
        <View style={styles.quickStat}>
          <Ionicons name="water-outline" size={isTablet ? 20 : 16} color="#87CEEB" />
          <Text style={styles.quickStatValue}>{main.humidity}%</Text>
          <Text style={styles.quickStatLabel}>Humedad</Text>
        </View>
        <View style={styles.quickStat}>
          <Ionicons name="speedometer-outline" size={isTablet ? 20 : 16} color="#87CEEB" />
          <Text style={styles.quickStatValue}>{wind.speed}m/s</Text>
          <Text style={styles.quickStatLabel}>Viento</Text>
        </View>
        <View style={styles.quickStat}>
          <Ionicons name="eye-outline" size={isTablet ? 20 : 16} color="#87CEEB" />
          <Text style={styles.quickStatValue}>{weatherData.visibility / 1000}km</Text>
          <Text style={styles.quickStatLabel}>Visibilidad</Text>
        </View>
      </View>

      {expanded && (
        <Animated.View style={styles.expandedContent}>
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Ionicons name="compass-outline" size={isTablet ? 24 : 20} color="#87CEEB" />
              <Text style={styles.detailValue}>{main.pressure} hPa</Text>
              <Text style={styles.detailLabel}>Presión atmosférica</Text>
            </View>
            
            <View style={styles.detailItem}>
              <Ionicons name="thermometer-outline" size={isTablet ? 24 : 20} color="#87CEEB" />
              <Text style={styles.detailValue}>{Math.round(main.temp_max)}°</Text>
              <Text style={styles.detailLabel}>Máxima</Text>
            </View>
            
            <View style={styles.detailItem}>
              <Ionicons name="thermometer-outline" size={isTablet ? 24 : 20} color="#87CEEB" />
              <Text style={styles.detailValue}>{Math.round(main.temp_min)}°</Text>
              <Text style={styles.detailLabel}>Mínima</Text>
            </View>
            
            <View style={styles.detailItem}>
              <Ionicons name="cloud-outline" size={isTablet ? 24 : 20} color="#87CEEB" />
              <Text style={styles.detailValue}>{weatherData.clouds.all}%</Text>
              <Text style={styles.detailLabel}>Nubosidad</Text>
            </View>
          </View>

          <View style={styles.sunTimes}>
            <View style={styles.sunTime}>
              <Ionicons name="sunny-outline" size={isTablet ? 24 : 20} color="#FFD700" />
              <View style={styles.sunTimeInfo}>
                <Text style={styles.sunTimeLabel}>Amanecer</Text>
                <Text style={styles.sunTimeValue}>{sunrise}</Text>
              </View>
            </View>
            <View style={styles.sunTime}>
              <Ionicons name="moon-outline" size={isTablet ? 24 : 20} color="#FFA500" />
              <View style={styles.sunTimeInfo}>
                <Text style={styles.sunTimeLabel}>Atardecer</Text>
                <Text style={styles.sunTimeValue}>{sunset}</Text>
              </View>
            </View>
          </View>

          <View style={styles.recommendation}>
            <Ionicons name="bulb-outline" size={isTablet ? 20 : 16} color="#FFD700" />
            <Text style={styles.recommendationText}>{weatherConfig.recommendation}</Text>
          </View>
        </Animated.View>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: isTablet ? 32 : 24,
    padding: isTablet ? 28 : 20,
    marginBottom: isTablet ? 24 : 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
    minHeight: isSmallDevice ? 180 : 200,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: isTablet ? 20 : 16,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  city: {
    fontSize: isTablet ? 26 : 20,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 6,
    flexShrink: 1,
  },
  expandButton: {
    padding: 4,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  mainInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: isTablet ? 20 : 16,
  },
  temperatureContainer: {
    flex: 1,
  },
  temperature: {
    fontSize: isTablet ? 84 : 64,
    fontWeight: '300',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
    includeFontPadding: false,
  },
  weatherDescription: {
    fontSize: isTablet ? 20 : 16,
    color: 'white',
    marginTop: isTablet ? -12 : -8,
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  feelsLike: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  feelsLikeText: {
    color: 'rgba(255,255,255,0.9)',
    marginLeft: 6,
    fontSize: isTablet ? 16 : 14,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  weatherIcon: {
    width: isTablet ? 140 : 100,
    height: isTablet ? 140 : 100,
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  quickStat: {
    alignItems: 'center',
    padding: isTablet ? 12 : 8,
  },
  quickStatValue: {
    fontSize: isTablet ? 18 : 16,
    fontWeight: 'bold',
    color: 'white',
    marginVertical: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  quickStatLabel: {
    fontSize: isTablet ? 12 : 10,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  expandedContent: {
    marginTop: isTablet ? 24 : 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
    paddingTop: isTablet ? 24 : 16,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: isTablet ? 24 : 16,
  },
  detailItem: {
    alignItems: 'center',
    width: '48%',
    marginBottom: isTablet ? 16 : 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: isTablet ? 20 : 16,
    borderRadius: 16,
  },
  detailValue: {
    fontSize: isTablet ? 20 : 18,
    fontWeight: 'bold',
    color: 'white',
    marginVertical: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  detailLabel: {
    fontSize: isTablet ? 12 : 10,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  sunTimes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: isTablet ? 20 : 16,
  },
  sunTime: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: isTablet ? 16 : 12,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 6,
  },
  sunTimeInfo: {
    marginLeft: 8,
  },
  sunTimeLabel: {
    fontSize: isTablet ? 12 : 10,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 2,
  },
  sunTimeValue: {
    fontSize: isTablet ? 16 : 14,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  recommendation: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    padding: isTablet ? 20 : 16,
    borderRadius: 16,
  },
  recommendationText: {
    color: 'white',
    marginLeft: 12,
    fontSize: isTablet ? 16 : 14,
    flex: 1,
    fontStyle: 'italic',
    lineHeight: isTablet ? 22 : 18,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
});

export default WeatherCard;