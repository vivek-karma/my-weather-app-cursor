import { WeatherData, ForecastData, HistoricalDataPoint } from '@/types/weather';

const API_BASE = process.env.NEXT_PUBLIC_WEATHER_API_URL || 'http://localhost:8080';

export async function getCurrentWeather(city: string): Promise<WeatherData | null> {
  const cityName = city.includes(',') ? city.split(',')[0].trim() : city.trim();
  try {
    const response = await fetch(
      `${API_BASE}/api/weather/current?city=${encodeURIComponent(cityName)}`
    );
    if (!response.ok) return null;
    const data = await response.json();
    return {
      location: data.location,
      temperature: data.temperature,
      condition: data.condition,
      humidity: data.humidity,
      windSpeed: data.windSpeed,
      pressure: data.pressure ?? 0,
      visibility: data.visibility ?? 0,
      icon: data.icon ?? '',
      date: data.date ?? new Date().toISOString(),
    };
  } catch (error) {
    console.error('Error fetching current weather:', error);
    return null;
  }
}

export async function getForecast(city: string): Promise<ForecastData[]> {
  const cityName = city.includes(',') ? city.split(',')[0].trim() : city.trim();
  try {
    const response = await fetch(
      `${API_BASE}/api/weather/forecast?city=${encodeURIComponent(cityName)}`
    );
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching forecast:', error);
    return [];
  }
}

export async function getHistoricalData(
  location: string,
  days: number
): Promise<HistoricalDataPoint[]> {
  try {
    const response = await fetch(
      `${API_BASE}/api/weather/historical?location=${encodeURIComponent(location)}&days=${days}`
    );
    if (!response.ok) return [];
    const data = await response.json();
    if (!Array.isArray(data)) return [];
    return data.map((d: { date: string; temperature: number; humidity: number; windSpeed: number; precipitation?: number }) => ({
      date: d.date,
      temperature: d.temperature,
      humidity: d.humidity,
      windSpeed: d.windSpeed,
      precipitation: d.precipitation ?? 0,
    }));
  } catch (error) {
    console.error('Error fetching historical data:', error);
    return [];
  }
}
