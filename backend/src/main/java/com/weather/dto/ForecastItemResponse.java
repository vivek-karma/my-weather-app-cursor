package com.weather.dto;

public record ForecastItemResponse(
    String date,
    Integer temperature,
    String condition,
    Integer humidity,
    Integer windSpeed,
    String icon
) {}
