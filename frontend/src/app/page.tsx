'use client';

import { useState, useEffect } from 'react';
import CurrentWeather from '@/components/CurrentWeather';
import HistoricalData from '@/components/HistoricalData';
import { WeatherData, ForecastData } from '@/types/weather';
import { getCurrentWeather, getForecast } from '@/api/weatherService';

type Tab = 'current' | 'historical';

const cities = [
  'New York, NY',
  'Los Angeles, CA',
  'London, UK',
  'Tokyo, JP',
  'Paris, FR',
  'Sydney, AU',
  'Mumbai, IN',
  'Toronto, CA',
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('current');
  const [selectedLocation, setSelectedLocation] = useState('New York, NY');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadWeatherData();
  }, [selectedLocation]);

  const loadWeatherData = async () => {
    setLoading(true);
    
    const cityName = selectedLocation.split(',')[0];
    const weatherData = await getCurrentWeather(cityName);
    const forecastData = await getForecast(cityName);
    
    setWeather(weatherData);
    setForecast(forecastData);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Weather App</h1>
          <p className="text-secondary text-lg">Current conditions and historical trends</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('current')}
            className={`px-8 py-3 rounded-full font-medium transition-all ${
              activeTab === 'current'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'bg-transparent text-secondary hover:bg-white/50'
            }`}
          >
            Current Weather
          </button>
          <button
            onClick={() => setActiveTab('historical')}
            className={`px-8 py-3 rounded-full font-medium transition-all ${
              activeTab === 'historical'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'bg-transparent text-secondary hover:bg-white/50'
            }`}
          >
            Historical Data
          </button>
        </div>

        {/* Location Selector */}
        <div className="bg-card rounded-3xl p-8 shadow-sm mb-6">
          <h2 className="text-xl font-semibold mb-4">Select Location</h2>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full max-w-md px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Content */}
        {activeTab === 'current' ? (
          <CurrentWeather weather={weather} forecast={forecast} loading={loading} />
        ) : (
          <HistoricalData location={selectedLocation} />
        )}
      </div>
    </div>
  );
}
