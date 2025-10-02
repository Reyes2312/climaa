import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ActivityIndicator, Platform, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import { SatelliteData } from '../types/weather';

interface SatelliteViewProps {
  weatherData: any;
  onClose: () => void;
}

const { width, height } = Dimensions.get('window');
const isSmallScreen = width < 375;

const SatelliteView: React.FC<SatelliteViewProps> = ({ weatherData, onClose }) => {
  const [selectedLayer, setSelectedLayer] = useState<'clouds' | 'precipitation' | 'temp' | 'wind'>('clouds');
  const [loading, setLoading] = useState(true);

  const getMapUrl = () => {
    const baseUrl = 'https://openweathermap.org/weathermap';
    const { lat, lon } = weatherData.coord;
    
    const layers = {
      clouds: 'clouds_new',
      precipitation: 'precipitation_new',
      temp: 'temp_new',
      wind: 'wind_new'
    };

    return `${baseUrl}?basemap=map&cities=true&layer=${layers[selectedLayer]}&lat=${lat}&lon=${lon}&zoom=6`;
  };

  const LayerButton: React.FC<{
    layer: typeof selectedLayer;
    icon: string;
    title: string;
  }> = ({ layer, icon, title }) => (
    <TouchableOpacity
      style={[
        styles.layerButton,
        selectedLayer === layer && styles.layerButtonActive,
        isSmallScreen && styles.layerButtonSmall
      ]}
      onPress={() => setSelectedLayer(layer)}
    >
      <Ionicons 
        name={icon as any} 
        size={isSmallScreen ? 16 : 20} 
        color={selectedLayer === layer ? '#667EEA' : '#666'} 
      />
      <Text style={[
        styles.layerButtonText,
        selectedLayer === layer && styles.layerButtonTextActive,
        isSmallScreen && styles.layerButtonTextSmall
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <LinearGradient
          colors={['#667EEA', '#764BA2']}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={onClose} style={styles.backButton}>
              <Ionicons name="arrow-back" size={isSmallScreen ? 20 : 24} color="white" />
            </TouchableOpacity>
            <Text style={[styles.title, isSmallScreen && styles.titleSmall]}>Vista Satelital</Text>
            <View style={styles.placeholder} />
          </View>

          <View style={styles.layerSelector}>
            <LayerButton layer="clouds" icon="cloud" title="Nubes" />
            <LayerButton layer="precipitation" icon="rainy" title="Precipitación" />
            <LayerButton layer="temp" icon="thermometer" title="Temperatura" />
            <LayerButton layer="wind" icon="flag" title="Viento" />
          </View>
        </LinearGradient>

        <View style={styles.mapContainer}>
          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#667EEA" />
              <Text style={styles.loadingText}>Cargando mapa...</Text>
            </View>
          )}
          
          <WebView
            source={{ uri: getMapUrl() }}
            style={styles.webview}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
          />
        </View>

        <View style={[styles.legend, isSmallScreen && styles.legendSmall]}>
          <Text style={[styles.legendTitle, isSmallScreen && styles.legendTitleSmall]}>
            Leyenda - {selectedLayer}
          </Text>
          <Text style={[styles.legendText, isSmallScreen && styles.legendTextSmall]}>
            {selectedLayer === 'clouds' && 'Blanco: Nubes densas, Azul: Nubes ligeras'}
            {selectedLayer === 'precipitation' && 'Azul: Lluvia ligera, Rojo: Lluvia intensa'}
            {selectedLayer === 'temp' && 'Rojo: Calor, Azul: Frío'}
            {selectedLayer === 'wind' && 'Flechas: Dirección y velocidad del viento'}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    paddingTop: Platform.OS === 'android' ? 40 : 50,
    paddingBottom: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '4%',
    marginBottom: 10,
  },
  backButton: {
    padding: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  titleSmall: {
    fontSize: 16,
  },
  placeholder: {
    width: 34,
  },
  layerSelector: {
    flexDirection: 'row',
    paddingHorizontal: '4%',
  },
  layerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    marginHorizontal: 3,
    paddingVertical: 8,
    paddingHorizontal: 5,
    borderRadius: 20,
  },
  layerButtonSmall: {
    paddingVertical: 5,
    marginHorizontal: 2,
  },
  layerButtonActive: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  layerButtonText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
  },
  layerButtonTextActive: {
    color: '#667EEA',
    fontWeight: '600',
  },
  layerButtonTextSmall: {
    fontSize: 10,
    marginLeft: 3,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.8)',
    zIndex: 10,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  legend: {
    backgroundColor: 'white',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  legendSmall: {
    padding: 8,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  legendTitleSmall: {
    fontSize: 13,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
  legendTextSmall: {
    fontSize: 10,
    lineHeight: 13,
  },
});

export default SatelliteView;