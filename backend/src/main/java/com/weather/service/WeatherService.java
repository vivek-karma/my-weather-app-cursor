package com.weather.service;

import com.weather.client.OpenWeatherClient;
import com.weather.dto.*;
import com.weather.entity.WeatherSnapshot;
import com.weather.repository.WeatherSnapshotRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class WeatherService {

    private final WeatherSnapshotRepository repository;
    private final OpenWeatherClient openWeatherClient;

    @Value("${weather.cities:New York,London,Tokyo}")
    private String citiesConfig;

    public WeatherService(WeatherSnapshotRepository repository, OpenWeatherClient openWeatherClient) {
        this.repository = repository;
        this.openWeatherClient = openWeatherClient;
    }

    public WeatherResponse getCurrentWeather(String cityName) {
        String location = cityName.trim();
        WeatherSnapshot snapshot = repository.findFirstByLocationOrderByRecordedAtDesc(location)
            .orElseGet(() -> fetchAndSave(location));
        if (snapshot == null) {
            snapshot = fetchAndSave(location);
        }
        if (snapshot == null) return null;
        return toWeatherResponse(snapshot);
    }

    public List<ForecastItemResponse> getForecast(String cityName) {
        return openWeatherClient.fetchForecast(cityName.trim()).stream()
            .map(f -> new ForecastItemResponse(f.date(), f.temperature(), f.condition(), f.humidity(), f.windSpeed(), f.icon()))
            .collect(Collectors.toList());
    }

    public List<HistoricalDataPointResponse> getHistorical(String location, int days) {
        String loc = location.contains(",") ? location.split(",")[0].trim() : location.trim();
        Instant since = Instant.now().minus(days, ChronoUnit.DAYS);
        List<WeatherSnapshot> snapshots = repository.findByLocationAndRecordedAtAfterOrderByRecordedAtAsc(loc, since);
        // Aggregate by date (one point per day: avg temp/humidity/wind, sum precipitation)
        Map<String, List<WeatherSnapshot>> byDate = snapshots.stream()
            .collect(Collectors.groupingBy(s -> s.getRecordedAt().toString().substring(0, 10)));
        List<HistoricalDataPointResponse> result = new ArrayList<>();
        for (Map.Entry<String, List<WeatherSnapshot>> e : byDate.entrySet()) {
            List<WeatherSnapshot> dayList = e.getValue();
            int avgTemp = (int) Math.round(dayList.stream().mapToInt(s -> s.getTemperature() != null ? s.getTemperature() : 0).average().orElse(0));
            int avgHum = (int) Math.round(dayList.stream().mapToInt(s -> s.getHumidity() != null ? s.getHumidity() : 0).average().orElse(0));
            int avgWind = (int) Math.round(dayList.stream().mapToInt(s -> s.getWindSpeed() != null ? s.getWindSpeed() : 0).average().orElse(0));
            double precip = dayList.stream().mapToDouble(s -> s.getPrecipitation() != null ? s.getPrecipitation() : 0).sum();
            result.add(new HistoricalDataPointResponse(e.getKey(), avgTemp, avgHum, avgWind, precip));
        }
        result.sort(Comparator.comparing(HistoricalDataPointResponse::date));
        return result;
    }

    public WeatherSnapshot fetchAndSave(String cityName) {
        WeatherSnapshot snapshot = openWeatherClient.fetchCurrentWeather(cityName);
        if (snapshot != null) {
            repository.save(snapshot);
        }
        return snapshot;
    }

    public void fetchAndSaveAllConfiguredCities() {
        List<String> cities = Arrays.stream(citiesConfig.split(","))
            .map(String::trim)
            .filter(s -> !s.isEmpty())
            .toList();
        for (String city : cities) {
            fetchAndSave(city);
        }
    }

    private WeatherResponse toWeatherResponse(WeatherSnapshot s) {
        String loc = s.getCountryCode() != null ? s.getLocation() + ", " + s.getCountryCode() : s.getLocation();
        return new WeatherResponse(
            loc,
            s.getTemperature(),
            s.getCondition(),
            s.getHumidity(),
            s.getWindSpeed(),
            s.getPressure(),
            s.getVisibility(),
            s.getIcon(),
            s.getRecordedAt().toString()
        );
    }
}
