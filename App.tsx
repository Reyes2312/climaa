import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  StatusBar, 
  TouchableOpacity, 
  Alert, 
  Dimensions,
  ScrollView,
  Text,
  Platform
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import Constants from 'expo-constants';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import * as Location from 'expo-location'; // <--- IMPORTANTE
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import HourlyForecastComponent from './components/HourlyForecast';
import SearchBar from './components/SearchBar';
import Loading from './components/Loading';
import WeatherAnimation from './components/WeatherAnimation';
import Login from './components/Login';
import NotificationsComponent from './components/Notifications';
import Alerts from './components/Alerts';
import SatelliteView from './components/SatelliteView';
import { getCurrentWeather, getForecast, getWeatherByCityName } from './utils/api';
import { getHourlyForecast } from './utils/weatherUtils';
import { WeatherData, ForecastData, User, NotificationSettings } from './types/weather';

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;
const isSmallDevice = height < 700;
const isExpoGo = Constants.appOwnership === 'expo';

// Configurar notificaciones locales
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// Configurar canal de notificaciones para Android
const configureNotifications = async () => {
  if (Platform.OS === 'android' && !isExpoGo) {
    try {
      await Notifications.setNotificationChannelAsync('weather-alerts', {
        name: 'Alertas Climáticas',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    } catch (error) {
      console.log('Error configurando canal de notificaciones:', error);
    }
  }
};

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [forecastData, setForecastData] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const [showSatellite, setShowSatellite] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    enabled: true,
    temperatureAlerts: true,
    rainAlerts: true,
    stormAlerts: true,
    dailyForecast: true,
    minTemp: 10,
    maxTemp: 30,
  });

  useEffect(() => {
    configureNotifications();
    requestPermissions();
    loadInitialWeather();
  }, []);

  useEffect(() => {
    if (weatherData && notificationSettings.enabled) {
      checkWeatherAlerts();
    }
  }, [weatherData, notificationSettings]);

  const requestPermissions = async () => {
    if (isExpoGo) {
      console.log('Expo Go: Notificaciones push no disponibles');
      return;
    }
    
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permisos de notificación no concedidos');
      } else {
        console.log('Permisos de notificación concedidos');
      }
    } catch (error) {
      console.log('Error solicitando permisos:', error);
    }
  };

  // MODIFICADO: Obtener clima por ubicación real
  const loadInitialWeather = async () => {
    try {
      setLoading(true);
      // Solicitar permisos de ubicación
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permiso denegado', 'No se pudo obtener la ubicación. Mostrando clima de Madrid.');
        // Fallback a Madrid si no hay permiso
        const weather = await getWeatherByCityName('Madrid');
        const forecast = await getForecast(weather.coord.lat, weather.coord.lon);
        setWeatherData(weather);
        setForecastData(forecast);
        return;
      }
      // Obtener ubicación actual
      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      // Consultar clima con coordenadas actuales
      const weather = await getCurrentWeather(latitude, longitude);
      const forecast = await getForecast(latitude, longitude);
      setWeatherData(weather);
      setForecastData(forecast);
    } catch (error) {
      console.log('Error cargando clima inicial:', error);
      Alert.alert('Error', 'No se pudo cargar la información del clima inicial. Verifica tu conexión a internet.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      Alert.alert('Error', 'Por favor ingresa el nombre de una ciudad');
      return;
    }

    setLoading(true);
    try {
      const weather = await getWeatherByCityName(query);
      const forecast = await getForecast(weather.coord.lat, weather.coord.lon);
      setWeatherData(weather);
      setForecastData(forecast);
      setExpanded(false);
    } catch (error) {
      console.log('Error buscando ciudad:', error);
      Alert.alert('Error', 'No se pudo encontrar la ciudad especificada. Por favor, verifica el nombre e intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const checkWeatherAlerts = async () => {
    if (!weatherData || !notificationSettings.enabled) return;

    const { main, weather } = weatherData;
    const currentTemp = Math.round(main.temp);

    // Alerta de temperatura
    if (notificationSettings.temperatureAlerts) {
      if (currentTemp < notificationSettings.minTemp) {
        await sendLocalNotification(
          '❄️ Alerta de Frío Extremo',
          `La temperatura actual en ${weatherData.name} es de ${currentTemp}°C, por debajo de tu temperatura mínima configurada de ${notificationSettings.minTemp}°C. Abrígate bien.`
        );
      } else if (currentTemp > notificationSettings.maxTemp) {
        await sendLocalNotification(
          '🔥 Alerta de Calor Extremo',
          `La temperatura actual en ${weatherData.name} es de ${currentTemp}°C, por encima de tu temperatura máxima configurada de ${notificationSettings.maxTemp}°C. Mantente hidratado.`
        );
      }
    }

    // Alerta de lluvia
    if (notificationSettings.rainAlerts && 
        (weather[0].main.toLowerCase().includes('rain') || 
         weather[0].description.includes('lluvia'))) {
      await sendLocalNotification(
        '🌧️ Lluvia Detectada',
        `Está lloviendo en ${weatherData.name}. No olvides tu paraguas y chamarra impermeable!`
      );
    }

    // Alerta de tormenta
    if (notificationSettings.stormAlerts && 
        (weather[0].main.toLowerCase().includes('thunderstorm') || 
         weather[0].description.includes('tormenta'))) {
      await sendLocalNotification(
        '⚡ Alerta de Tormenta Eléctrica',
        `Hay una tormenta eléctrica en ${weatherData.name}. Evita actividades al aire libre y busca refugio.`
      );
    }
  };

  const sendLocalNotification = async (title: string, body: string) => {
    // Si está en Expo Go, mostrar alerta en lugar de notificación
    if (isExpoGo) {
      Alert.alert(title, body);
      return;
    }
    
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          sound: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
          channelId: 'weather-alerts',
        },
        trigger: null,
      });
      console.log('Notificación enviada:', title);
    } catch (error) {
      console.log('Error enviando notificación local:', error);
      // Fallback: mostrar alerta si falla la notificación
      Alert.alert(title, body);
    }
  };

  const handleLogin = (userData: { email: string; name: string }) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: userData.email,
      name: userData.name
    };
    setUser(newUser);
    
    Alert.alert(
      '¡Bienvenido!', 
      `Hola ${userData.name}, te damos la bienvenida a ClimaApp.`
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que deseas cerrar tu sesión?',
      [
        { 
          text: 'Cancelar', 
          style: 'cancel' 
        },
        { 
          text: 'Cerrar Sesión', 
          style: 'destructive',
          onPress: () => {
            setUser(null);
            setWeatherData(null);
            setForecastData(null);
            setExpanded(false);
          }
        }
      ]
    );
  };

  // Mostrar pantalla de login si no hay usuario
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // Mostrar loading mientras carga
  if (loading) {
    return <Loading />;
  }

  // Mostrar vista satelital si está activa
  if (showSatellite && weatherData) {
    return (
      <SatelliteView 
        weatherData={weatherData} 
        onClose={() => setShowSatellite(false)} 
      />
    );
  }

  // Mostrar pantalla de alertas si está activa
  if (showAlerts) {
    return (
      <Alerts onClose={() => setShowAlerts(false)} />
    );
  }
  // Mostrar configuración de notificaciones si está activa
  if (showNotifications) {
    return (
      <NotificationsComponent
        settings={notificationSettings}
        onSettingsChange={setNotificationSettings}
        onClose={() => setShowNotifications(false)}
      />
    );
  }

  // Pantalla principal de la aplicación
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#667EEA" />
        
        {/* Animación de fondo del clima */}
        <WeatherAnimation weatherIcon={weatherData?.weather[0].icon || '01d'} />
        
        {/* Header de la aplicación */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={handleLogout} 
            style={styles.headerButton}
            accessibilityLabel="Cerrar sesión"
          >
            <Ionicons name="log-out-outline" size={isTablet ? 28 : 24} color="white" />
          </TouchableOpacity>
          
          <View style={styles.headerTitle}>
            <Ionicons name="partly-sunny" size={isTablet ? 32 : 24} color="white" />
            <Text style={styles.headerTitleText}>ClimaApp</Text>
          </View>
          
          <View style={styles.headerButtons}>
            <TouchableOpacity 
              onPress={() => setShowSatellite(true)} 
              style={styles.headerButton}
              accessibilityLabel="Ver vista satelital"
            >
              <Ionicons name="map-outline" size={isTablet ? 28 : 24} color="white" />
            </TouchableOpacity>

            {/* Botón de configuración (ahora con campana) */}
            <TouchableOpacity 
              onPress={() => setShowNotifications(true)}
              style={styles.headerButton}
              accessibilityLabel="Configurar notificaciones"
            >
              <Ionicons name="notifications-outline" size={isTablet ? 28 : 24} color="white" />
            </TouchableOpacity>

            {/* Botón de alertas (campanita) */}
            <TouchableOpacity 
              onPress={() => setShowAlerts(true)}
              style={styles.headerButton}
              accessibilityLabel="Ver alertas"
            >
              <Ionicons name="alert-circle-outline" size={isTablet ? 28 : 24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Contenido principal con scroll */}
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Barra de búsqueda */}
          <SearchBar onSearch={handleSearch} />

          {/* Contenido del clima */}
          <View style={styles.content}>
            {weatherData && (
              <>
                {/* Tarjeta principal del clima */}
                <WeatherCard
                  weatherData={weatherData}
                  city={weatherData.name}
                  onExpand={() => setExpanded(!expanded)}
                  expanded={expanded}
                />

                {/* Pronóstico por horas */}
                {forecastData && (
                  <HourlyForecastComponent
                    forecast={getHourlyForecast(forecastData)}
                  />
                )}

                {/* Pronóstico de 5 días */}
                {forecastData && (
                  <ForecastList forecastData={forecastData} />
                )}
              </>
            )}

            {/* Mensaje si no hay datos */}
            {!weatherData && !loading && (
              <View style={styles.noDataContainer}>
                <Ionicons name="cloud-offline-outline" size={64} color="#94A3B8" />
                <Text style={styles.noDataText}>No hay datos del clima disponibles</Text>
                <TouchableOpacity 
                  style={styles.retryButton}
                  onPress={loadInitialWeather}
                >
                  <Text style={styles.retryButtonText}>Reintentar</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: isSmallDevice ? 20 : 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: isTablet ? 24 : 16,
    paddingTop: isSmallDevice ? 10 : 16,
    paddingBottom: isSmallDevice ? 12 : 16,
    backgroundColor: '#667EEA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  headerTitleText: {
    fontSize: isTablet ? 24 : 20,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 8,
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    padding: isTablet ? 12 : 8,
    marginLeft: isTablet ? 16 : 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B6B',
  },
  content: {
    flex: 1,
    padding: isTablet ? 24 : 16,
    paddingTop: isSmallDevice ? 8 : 16,
  },
  noDataContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 20,
  },
  noDataText: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: '#667EEA',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});