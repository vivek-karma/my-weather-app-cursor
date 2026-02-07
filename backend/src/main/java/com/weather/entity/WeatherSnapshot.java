package com.weather.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "weather_snapshot", indexes = {
    @Index(name = "idx_weather_location_recorded", columnList = "location, recorded_at")
})
public class WeatherSnapshot {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String location;

    @Column(name = "country_code", length = 10)
    private String countryCode;

    @Column(name = "recorded_at", nullable = false)
    private Instant recordedAt;

    @Column(nullable = false)
    private Integer temperature;

    @Column(nullable = false, length = 50)
    private String condition;

    @Column(nullable = false)
    private Integer humidity;

    @Column(name = "wind_speed")
    private Integer windSpeed;

    private Integer pressure;
    private Integer visibility;

    @Column(length = 10)
    private String icon;

    @Column(nullable = true)
    private Double precipitation;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getCountryCode() { return countryCode; }
    public void setCountryCode(String countryCode) { this.countryCode = countryCode; }
    public Instant getRecordedAt() { return recordedAt; }
    public void setRecordedAt(Instant recordedAt) { this.recordedAt = recordedAt; }
    public Integer getTemperature() { return temperature; }
    public void setTemperature(Integer temperature) { this.temperature = temperature; }
    public String getCondition() { return condition; }
    public void setCondition(String condition) { this.condition = condition; }
    public Integer getHumidity() { return humidity; }
    public void setHumidity(Integer humidity) { this.humidity = humidity; }
    public Integer getWindSpeed() { return windSpeed; }
    public void setWindSpeed(Integer windSpeed) { this.windSpeed = windSpeed; }
    public Integer getPressure() { return pressure; }
    public void setPressure(Integer pressure) { this.pressure = pressure; }
    public Integer getVisibility() { return visibility; }
    public void setVisibility(Integer visibility) { this.visibility = visibility; }
    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }
    public Double getPrecipitation() { return precipitation; }
    public void setPrecipitation(Double precipitation) { this.precipitation = precipitation; }
}
