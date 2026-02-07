package com.weather.controller;

import com.weather.dto.*;
import com.weather.service.WeatherService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/weather")
@CrossOrigin(origins = "${cors.allowed-origins:http://localhost:3000}")
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping("/current")
    public ResponseEntity<WeatherResponse> getCurrent(@RequestParam String city) {
        WeatherResponse response = weatherService.getCurrentWeather(city);
        return response != null ? ResponseEntity.ok(response) : ResponseEntity.notFound().build();
    }

    @GetMapping("/forecast")
    public ResponseEntity<List<ForecastItemResponse>> getForecast(@RequestParam String city) {
        List<ForecastItemResponse> list = weatherService.getForecast(city);
        return ResponseEntity.ok(list);
    }

    @GetMapping("/historical")
    public ResponseEntity<List<HistoricalDataPointResponse>> getHistorical(
            @RequestParam String location,
            @RequestParam(defaultValue = "30") int days) {
        if (days <= 0 || days > 365) days = 30;
        List<HistoricalDataPointResponse> list = weatherService.getHistorical(location, days);
        return ResponseEntity.ok(list);
    }

    @PostMapping("/refresh")
    public ResponseEntity<WeatherResponse> refresh(@RequestParam String city) {
        WeatherResponse response = weatherService.getCurrentWeather(city);
        return response != null ? ResponseEntity.ok(response) : ResponseEntity.notFound().build();
    }
}
