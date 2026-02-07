package com.weather.client;

import com.weather.entity.WeatherSnapshot;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Component
public class OpenWeatherClient {

    private final RestTemplate restTemplate = new RestTemplate();
    private final String baseUrl;
    private final String apiKey;

    public OpenWeatherClient(
            @Value("${openweather.base-url}") String baseUrl,
            @Value("${openweather.api-key}") String apiKey) {
        this.baseUrl = baseUrl;
        this.apiKey = apiKey == null ? "" : apiKey;
    }

    public WeatherSnapshot fetchCurrentWeather(String cityName) {
        if (apiKey.isBlank()) return null;
        String url = baseUrl + "/weather?q=" + cityName + "&appid=" + apiKey + "&units=metric";
        try {
            OpenWeatherDto dto = restTemplate.getForObject(url, OpenWeatherDto.class);
            if (dto == null || dto.getMain() == null) return null;
            return mapToSnapshot(dto);
        } catch (Exception e) {
            return null;
        }
    }

    public List<ForecastItemDto> fetchForecast(String cityName) {
        if (apiKey.isBlank()) return Collections.emptyList();
        String url = baseUrl + "/forecast?q=" + cityName + "&appid=" + apiKey + "&units=metric";
        try {
            OpenWeatherForecastDto dto = restTemplate.getForObject(url, OpenWeatherForecastDto.class);
            if (dto == null || dto.getList() == null) return Collections.emptyList();
            List<ForecastItemDto> result = new ArrayList<>();
            for (OpenWeatherForecastDto.ForecastItem item : dto.getList().stream().limit(8).toList()) {
                result.add(new ForecastItemDto(
                    item.getDtTxt(),
                    item.getMain() != null && item.getMain().getTemp() != null ? item.getMain().getTemp().intValue() : 0,
                    item.getWeather() != null && !item.getWeather().isEmpty() ? item.getWeather().get(0).getMain() : "",
                    item.getMain() != null ? item.getMain().getHumidity() : 0,
                    item.getWind() != null && item.getWind().getSpeed() != null ? (int) Math.round(item.getWind().getSpeed() * 2.237) : 0,
                    item.getWeather() != null && !item.getWeather().isEmpty() ? item.getWeather().get(0).getIcon() : ""
                ));
            }
            return result;
        } catch (Exception e) {
            return Collections.emptyList();
        }
    }

    private WeatherSnapshot mapToSnapshot(OpenWeatherDto dto) {
        WeatherSnapshot s = new WeatherSnapshot();
        s.setLocation(dto.getName());
        s.setCountryCode(dto.getSys() != null ? dto.getSys().getCountry() : null);
        s.setRecordedAt(Instant.now());
        s.setTemperature(dto.getMain().getTemp() != null ? dto.getMain().getTemp().intValue() : 0);
        s.setCondition(dto.getWeather() != null && !dto.getWeather().isEmpty() ? dto.getWeather().get(0).getMain() : "");
        s.setHumidity(dto.getMain().getHumidity() != null ? dto.getMain().getHumidity() : 0);
        s.setWindSpeed(dto.getWind() != null && dto.getWind().getSpeed() != null ? (int) Math.round(dto.getWind().getSpeed() * 2.237) : 0);
        s.setPressure(dto.getMain().getPressure());
        s.setVisibility(dto.getVisibility() != null ? (int) Math.round(dto.getVisibility() / 1609.0) : null);
        s.setIcon(dto.getWeather() != null && !dto.getWeather().isEmpty() ? dto.getWeather().get(0).getIcon() : null);
        s.setPrecipitation(null);
        return s;
    }

    public record ForecastItemDto(String date, int temperature, String condition, int humidity, int windSpeed, String icon) {}
}
