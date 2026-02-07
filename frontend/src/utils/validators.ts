/**
 * Validation Utilities
 */

/**
 * Validate API key format
 * @param apiKey - API key to validate
 * @returns - Boolean indicating if API key is valid
 */
export function isValidApiKey(apiKey: string): boolean {
  return apiKey && apiKey.length > 0 && apiKey !== 'demo';
}

/**
 * Validate city name
 * @param city - City name to validate
 * @returns - Boolean indicating if city name is valid
 */
export function isValidCity(city: string): boolean {
  return /^[a-zA-Z\s\-']+$/.test(city.trim());
}

/**
 * Validate temperature range
 * @param temp - Temperature to validate
 * @returns - Boolean indicating if temperature is valid
 */
export function isValidTemperature(temp: number): boolean {
  return temp >= -100 && temp <= 150;
}

/**
 * Validate humidity percentage
 * @param humidity - Humidity percentage to validate
 * @returns - Boolean indicating if humidity is valid
 */
export function isValidHumidity(humidity: number): boolean {
  return humidity >= 0 && humidity <= 100;
}

/**
 * Validate wind speed
 * @param windSpeed - Wind speed to validate
 * @returns - Boolean indicating if wind speed is valid
 */
export function isValidWindSpeed(windSpeed: number): boolean {
  return windSpeed >= 0 && windSpeed <= 300;
}

/**
 * Validate pressure
 * @param pressure - Pressure in mb to validate
 * @returns - Boolean indicating if pressure is valid
 */
export function isValidPressure(pressure: number): boolean {
  return pressure >= 900 && pressure <= 1100;
}

/**
 * Validate weather data object
 * @param data - Weather data to validate
 * @returns - Boolean indicating if weather data is valid
 */
export function isValidWeatherData(data: any): boolean {
  return (
    data &&
    typeof data.temperature === 'number' &&
    isValidTemperature(data.temperature) &&
    typeof data.humidity === 'number' &&
    isValidHumidity(data.humidity) &&
    typeof data.windSpeed === 'number' &&
    isValidWindSpeed(data.windSpeed) &&
    typeof data.condition === 'string'
  );
}
