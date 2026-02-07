/**
 * Weather Icons Utility
 * Maps weather conditions to emoji icons
 */

export const weatherIcons: Record<string, string> = {
  'Clear': '☀️',
  'Clouds': '☁️',
  'Rain': '🌧️',
  'Drizzle': '🌦️',
  'Thunderstorm': '⛈️',
  'Snow': '❄️',
  'Mist': '🌫️',
  'Smoke': '🌫️',
  'Haze': '🌫️',
  'Dust': '🌫️',
  'Fog': '🌫️',
  'Sand': '🌫️',
  'Ash': '🌫️',
  'Squall': '💨',
  'Tornado': '🌪️',
  'Partly Cloudy': '⛅',
  'Cloudy': '☁️',
  'Sunny': '☀️',
};

/**
 * Get weather icon by condition
 * @param condition - Weather condition string
 * @returns - Emoji icon representing the condition
 */
export function getWeatherIcon(condition: string): string {
  return weatherIcons[condition] || '🌤️';
}

/**
 * Format temperature display
 * @param temp - Temperature in celsius
 * @param unit - Temperature unit (celsius or fahrenheit)
 * @returns - Formatted temperature string
 */
export function formatTemperature(temp: number, unit: 'C' | 'F' = 'C'): string {
  return `${Math.round(temp)}°${unit}`;
}

/**
 * Convert celsius to fahrenheit
 * @param celsius - Temperature in celsius
 * @returns - Temperature in fahrenheit
 */
export function celsiusToFahrenheit(celsius: number): number {
  return (celsius * 9/5) + 32;
}

/**
 * Format wind speed
 * @param speed - Wind speed in mph
 * @returns - Formatted wind speed string
 */
export function formatWindSpeed(speed: number): string {
  return `${Math.round(speed)} mph`;
}

/**
 * Format distance/visibility
 * @param miles - Distance in miles
 * @returns - Formatted distance string
 */
export function formatVisibility(miles: number): string {
  return `${Math.round(miles)} mi`;
}
