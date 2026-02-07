package com.weather.dto;

public record HistoricalDataPointResponse(
    String date,
    Integer temperature,
    Integer humidity,
    Integer windSpeed,
    Double precipitation
) {}
