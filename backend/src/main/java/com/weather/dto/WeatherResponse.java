package com.weather.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record WeatherResponse(
    String location,
    Integer temperature,
    String condition,
    Integer humidity,
    Integer windSpeed,
    Integer pressure,
    Integer visibility,
    String icon,
    String date
) {}
