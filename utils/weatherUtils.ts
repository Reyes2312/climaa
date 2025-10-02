import { ForecastData, HourlyForecast } from '../types/weather';

export const getWeatherConfig = (weatherCode: string) => {
  const weatherConfig: { [key: string]: any } = {
    '01d': { 
      gradient: ['#FF8C00', '#FFD700', '#FFA500'],
      icon: '☀️',
      background: 'sunny',
      recommendation: '¡Día perfectamente soleado! Ideal para actividades al aire libre, playa y deportes. Usa protector solar y mantente hidratado. 🌞'
    },
    '01n': { 
      gradient: ['#0F2027', '#203A43', '#2C5364'],
      icon: '🌙',
      background: 'night',
      recommendation: 'Noche despejada perfecta para observar las estrellas. Temperatura agradable para una caminata nocturna. ✨'
    },
    '02d': { 
      gradient: ['#56CCF2', '#2F80ED', '#1A56DB'],
      icon: '⛅',
      background: 'partly-cloudy',
      recommendation: 'Parcialmente nublado. Excelente para paseos y actividades exteriores sin calor extremo. 🚶‍♂️'
    },
    '02n': { 
      gradient: ['#1E3C72', '#2A5298', '#1E3C72'],
      icon: '☁️',
      background: 'partly-cloudy-night',
      recommendation: 'Noche con algunas nubes. Buen momento para disfrutar del aire fresco. 🌙'
    },
    '03d': { 
      gradient: ['#5D4157', '#A8CABA', '#5D4157'],
      icon: '☁️',
      background: 'cloudy',
      recommendation: 'Día mayormente nublado. Ideal para caminatas sin preocuparte por el sol intenso. 🌥️'
    },
    '03n': { 
      gradient: ['#3A3A3A', '#5D5D5D', '#3A3A3A'],
      icon: '☁️',
      background: 'cloudy-night',
      recommendation: 'Noche nublada. Temperatura estable, buena para descansar. 😴'
    },
    '04d': { 
      gradient: ['#4B79A1', '#283E51', '#4B79A1'],
      icon: '☁️',
      background: 'overcast',
      recommendation: 'Cielo completamente nublado. Perfecto para actividades bajo techo o visitar museos. 🏛️'
    },
    '04n': { 
      gradient: ['#2C3E50', '#34495E', '#2C3E50'],
      icon: '☁️',
      background: 'overcast-night',
      recommendation: 'Noche muy nublada. Ambiente tranquilo para leer o ver películas en casa. 📚'
    },
    '09d': { 
      gradient: ['#3A7BD5', '#00D2FF', '#3A7BD5'],
      icon: '🌧️',
      background: 'rainy',
      recommendation: 'Lluvia intensa. Recomendable usar impermeable y botas. Evita actividades al aire libre. ☔'
    },
    '09n': { 
      gradient: ['#2C3E50', '#4CA1AF', '#2C3E50'],
      icon: '🌧️',
      background: 'rainy-night',
      recommendation: 'Lluvia nocturna. Perfecto para dormir escuchando la lluvia. Usa ropa abrigadora. 🛌'
    },
    '10d': { 
      gradient: ['#4DA0B0', '#D39D38', '#4DA0B0'],
      icon: '🌦️',
      background: 'rain-sun',
      recommendation: 'Lluvia con claros. Lleva sombrilla y disfruta de los rayos de sol entre la lluvia. 🌦️'
    },
    '10n': { 
      gradient: ['#2C3E50', '#FD746C', '#2C3E50'],
      icon: '🌦️',
      background: 'rain-sun-night',
      recommendation: 'Chubascos nocturnos. Sal preparado con chamarra impermeable. 🧥'
    },
    '11d': { 
      gradient: ['#232526', '#414345', '#232526'],
      icon: '⛈️',
      background: 'storm',
      recommendation: 'Tormenta eléctrica. Permanece en interiores y desconecta aparatos eléctricos. ⚡'
    },
    '11n': { 
      gradient: ['#1A1A1A', '#333333', '#1A1A1A'],
      icon: '⛈️',
      background: 'storm-night',
      recommendation: 'Tormenta nocturna. Evita salir y mantente en lugar seguro hasta que pase. 🏠'
    },
    '13d': { 
      gradient: ['#E6DADA', '#274046', '#E6DADA'],
      icon: '❄️',
      background: 'snow',
      recommendation: '¡Está nevando! Hora de hacer muñecos de nieve. Abrígate bien y usa calzado antideslizante. ☃️'
    },
    '13n': { 
      gradient: ['#BBD2C5', '#536976', '#BBD2C5'],
      icon: '❄️',
      background: 'snow-night',
      recommendation: 'Nieve nocturna. Ambiente mágico pero frío. Perfecto para chocolate caliente en casa. ☕'
    },
    '50d': { 
      gradient: ['#606C88', '#3F4C6B', '#606C88'],
      icon: '🌫️',
      background: 'fog',
      recommendation: 'Niebla densa. Conduce con precaución, usa luces antiniebla y reduce la velocidad. 🚗'
    },
    '50n': { 
      gradient: ['#485563', '#29323C', '#485563'],
      icon: '🌫️',
      background: 'fog-night',
      recommendation: 'Niebla nocturna. Evita caminar por lugares no iluminados y maneja con extrema precaución. 🚶'
    }
  };

  return weatherConfig[weatherCode] || {
    gradient: ['#667EEA', '#764BA2', '#667EEA'],
    icon: '🌈',
    background: 'default',
    recommendation: 'Condiciones variables. Disfruta del día manteniéndote preparado para cambios climáticos. 💧'
  };
};

export const getHourlyForecast = (forecastData: ForecastData): HourlyForecast[] => {
  return forecastData.list.slice(0, 12).map((item: any) => ({
    time: new Date(item.dt * 1000).getHours() + ':00',
    temp: Math.round(item.main.temp),
    icon: item.weather[0].icon,
    precipitation: Math.round(item.pop * 100)
  }));
};

export const getTemperatureEmoji = (temp: number) => {
  if (temp >= 35) return '🔥';
  if (temp >= 30) return '🥵';
  if (temp >= 25) return '☀️';
  if (temp >= 20) return '😊';
  if (temp >= 15) return '⛅';
  if (temp >= 10) return '🍂';
  if (temp >= 5) return '❄️';
  if (temp >= 0) return '🥶';
  return '🧊';
};

export const getWindDirection = (degrees: number) => {
  if (degrees >= 337.5 || degrees < 22.5) return 'Norte';
  if (degrees >= 22.5 && degrees < 67.5) return 'Noreste';
  if (degrees >= 67.5 && degrees < 112.5) return 'Este';
  if (degrees >= 112.5 && degrees < 157.5) return 'Sureste';
  if (degrees >= 157.5 && degrees < 202.5) return 'Sur';
  if (degrees >= 202.5 && degrees < 247.5) return 'Suroeste';
  if (degrees >= 247.5 && degrees < 292.5) return 'Oeste';
  return 'Noroeste';
};