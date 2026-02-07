'use client';

import { Cloud, Droplets, Wind, Gauge, Eye } from 'lucide-react';
import { WeatherData, ForecastData } from '@/types/weather';
import { format } from 'date-fns';

interface CurrentWeatherProps {
  weather: WeatherData | null;
  forecast: ForecastData[];
  loading: boolean;
}

const weatherIcons: { [key: string]: string } = {
  'Clear': '☀️',
  'Clouds': '☁️',
  'Rain': '🌧️',
  'Partly Cloudy': '⛅',
  'Cloudy': '☁️',
  'Sunny': '☀️',
};

export default function CurrentWeather({ weather, forecast, loading }: CurrentWeatherProps) {
  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="bg-card rounded-3xl p-8 shadow-sm">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-20 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="bg-card rounded-3xl p-8 shadow-sm">
        <p className="text-secondary">No weather data available. Please select a location.</p>
      </div>
    );
  }

  const yesterday = forecast[0] || null;
  const tomorrow = forecast[1] || null;
  const lastYear = { ...weather, temperature: weather.temperature - 2 };

  return (
    <div className="space-y-6">
      {/* Current Weather Card */}
      <div className="bg-card rounded-3xl p-8 shadow-sm">
        <h2 className="text-xl font-semibold mb-1">Current Weather</h2>
        <p className="text-secondary text-sm mb-6">
          Today, {format(new Date(), 'MMMM d, yyyy')}
        </p>

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-6">
            <div className="text-6xl">
              {weatherIcons[weather.condition] || '☀️'}
            </div>
            <div>
              <div className="text-5xl font-bold">{weather.temperature}°C</div>
              <div className="text-secondary text-lg mt-1">{weather.condition}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-4">
            <div className="flex items-center gap-3">
              <Droplets className="text-primary w-5 h-5" />
              <div>
                <div className="text-sm text-secondary">Humidity</div>
                <div className="font-semibold">{weather.humidity}%</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Wind className="text-primary w-5 h-5" />
              <div>
                <div className="text-sm text-secondary">Wind Speed</div>
                <div className="font-semibold">{weather.windSpeed} mph</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Gauge className="text-primary w-5 h-5" />
              <div>
                <div className="text-sm text-secondary">Pressure</div>
                <div className="font-semibold">{weather.pressure} mb</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Eye className="text-primary w-5 h-5" />
              <div>
                <div className="text-sm text-secondary">Visibility</div>
                <div className="font-semibold">{weather.visibility} mi</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Yesterday & Tomorrow */}
      <div className="grid grid-cols-2 gap-6">
        {/* Yesterday Card */}
        <div className="bg-card rounded-3xl p-8 shadow-sm">
          <h3 className="text-lg font-semibold mb-1">Yesterday</h3>
          <p className="text-secondary text-sm mb-4">
            {yesterday ? format(new Date(yesterday.date), 'MMM d, yyyy') : 'N/A'}
          </p>
          {yesterday ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-4xl">{weatherIcons[yesterday.condition] || '☀️'}</span>
                <div>
                  <div className="text-3xl font-bold">{yesterday.temperature}°C</div>
                  <div className="text-secondary text-sm">{yesterday.condition}</div>
                </div>
              </div>
              <div className="space-y-2 text-right">
                <div className="flex items-center gap-2 justify-end">
                  <Droplets className="w-4 h-4 text-primary" />
                  <span className="text-sm">{yesterday.humidity}%</span>
                </div>
                <div className="flex items-center gap-2 justify-end">
                  <Wind className="w-4 h-4 text-primary" />
                  <span className="text-sm">{yesterday.windSpeed} mph</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-secondary">No data available</p>
          )}
        </div>

        {/* Tomorrow Card */}
        <div className="bg-card rounded-3xl p-8 shadow-sm">
          <h3 className="text-lg font-semibold mb-1">Tomorrow</h3>
          <p className="text-secondary text-sm mb-4">
            {tomorrow ? format(new Date(tomorrow.date), 'MMM d, yyyy') : 'N/A'}
          </p>
          {tomorrow ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-4xl">{weatherIcons[tomorrow.condition] || '☀️'}</span>
                <div>
                  <div className="text-3xl font-bold">{tomorrow.temperature}°C</div>
                  <div className="text-secondary text-sm">{tomorrow.condition}</div>
                </div>
              </div>
              <div className="space-y-2 text-right">
                <div className="flex items-center gap-2 justify-end">
                  <Droplets className="w-4 h-4 text-primary" />
                  <span className="text-sm">{tomorrow.humidity}%</span>
                </div>
                <div className="flex items-center gap-2 justify-end">
                  <Wind className="w-4 h-4 text-primary" />
                  <span className="text-sm">{tomorrow.windSpeed} mph</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-secondary">No data available</p>
          )}
        </div>
      </div>

      {/* Last Year Comparison */}
      <div className="bg-card rounded-3xl p-8 shadow-sm">
        <h3 className="text-lg font-semibold mb-1">Last Year on This Day</h3>
        <p className="text-secondary text-sm mb-4">
          {format(new Date(), 'MMM d, yyyy')} ({new Date().getFullYear() - 1})
        </p>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-6">
            <span className="text-5xl">{weatherIcons[lastYear.condition] || '☀️'}</span>
            <div>
              <div className="text-4xl font-bold">
                {lastYear.temperature}°C
                <span className="text-2xl ml-3 text-green-500">
                  {lastYear.temperature < weather.temperature ? '+' : '-'}{Math.abs(lastYear.temperature - weather.temperature)}°C
                </span>
              </div>
              <div className="text-secondary text-lg mt-1">{lastYear.condition}</div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 text-right">
            <div>
              <div className="text-sm text-secondary">Humidity</div>
              <div className="font-semibold">{lastYear.humidity}% <span className="text-green-500">({lastYear.humidity > weather.humidity ? '+' : '-'}{Math.abs(lastYear.humidity - weather.humidity)}%)</span></div>
            </div>
            <div>
              <div className="text-sm text-secondary">Wind Speed</div>
              <div className="font-semibold">{lastYear.windSpeed} mph</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
