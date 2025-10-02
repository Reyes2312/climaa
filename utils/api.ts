import axios from 'axios';
import { WeatherData, ForecastData, CityData } from '../types/weather';

const API_KEY = '710a672b10b43c95b03ffc5675cf6e4d'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

export const getCurrentWeather = async (lat: number, lon: number): Promise<WeatherData> => {
  try {
    const response = await axios.get(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching current weather:', error);
    throw error;
  }
};

export const getForecast = async (lat: number, lon: number): Promise<ForecastData> => {
  try {
    const response = await axios.get(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};

export const searchCity = async (cityName: string): Promise<CityData[]> => {
  try {
    const response = await axios.get(
      `${GEO_URL}/direct?q=${cityName}&limit=5&appid=${API_KEY}`
    );
    return response.data;
  } catch (error) {
    console.error('Error searching city:', error);
    throw error;
  }
};

export const getWeatherByCityName = async (cityName: string): Promise<WeatherData> => {
  try {
    const response = await axios.get(
      `${BASE_URL}/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=es`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching weather by city:', error);
    throw error;
  }
};