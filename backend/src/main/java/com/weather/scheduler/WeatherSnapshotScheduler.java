package com.weather.scheduler;

import com.weather.service.WeatherService;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class WeatherSnapshotScheduler {

    private final WeatherService weatherService;

    public WeatherSnapshotScheduler(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @Scheduled(cron = "${weather.snapshot-interval-cron:0 0 * * * ?}")
    public void saveWeatherSnapshots() {
        weatherService.fetchAndSaveAllConfiguredCities();
    }
}
