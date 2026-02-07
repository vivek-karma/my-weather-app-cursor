export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  icon: string;
  date: string;
}

export interface ForecastData {
  date: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export interface HistoricalDataPoint {
  date: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
}

export interface HistoricalStats {
  avgTemperature: number;
  avgHumidity: number;
  avgWindSpeed: number;
  totalPrecipitation: number;
}

export type TimeRange = 'Last 7 Days' | 'Last 30 Days' | 'Last 90 Days';
export type DataType = 'Temperature' | 'Humidity' | 'Wind Speed' | 'Precipitation';
