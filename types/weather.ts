export interface WeatherData {
  coord: {
    lon: number;
    lat: number;
  };
  weather: {
    id: number;
    main: string;
    description: string;
    icon: string;
  }[];
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
    sea_level?: number;
    grnd_level?: number;
  };
  visibility: number;
  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };
  clouds: {
    all: number;
  };
  dt: number;
  sys: {
    type?: number;
    id?: number;
    country: string;
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  id: number;
  name: string;
  cod: number;
}

export interface ForecastData {
  list: {
    dt: number;
    main: {
      temp: number;
      feels_like: number;
      temp_min: number;
      temp_max: number;
      pressure: number;
      humidity: number;
    };
    weather: {
      id: number;
      main: string;
      description: string;
      icon: string;
    }[];
    clouds: {
      all: number;
    };
    wind: {
      speed: number;
      deg: number;
    };
    visibility: number;
    pop: number;
    dt_txt: string;
  }[];
  city: {
    id: number;
    name: string;
    coord: {
      lat: number;
      lon: number;
    };
    country: string;
    timezone: number;
  };
}

export interface CityData {
  name: string;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}

export interface WeatherConditions {
  [key: string]: {
    gradient: string[];
    icon: string;
    recommendations: string[];
    emoji: string;
  };
}

export interface HourlyForecast {
  time: string;
  temp: number;
  icon: string;
  precipitation: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface NotificationSettings {
  enabled: boolean;
  temperatureAlerts: boolean;
  rainAlerts: boolean;
  stormAlerts: boolean;
  dailyForecast: boolean;
  minTemp: number;
  maxTemp: number;
}

export interface SatelliteData {
  lat: number;
  lon: number;
  zoom: number;
  layer: 'clouds' | 'precipitation' | 'pressure' | 'wind' | 'temp';
}