package com.weather.client;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class OpenWeatherForecastDto {
    private List<ForecastItem> list;

    public List<ForecastItem> getList() { return list; }
    public void setList(List<ForecastItem> list) { this.list = list; }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ForecastItem {
        @JsonProperty("dt_txt")
        private String dtTxt;
        private OpenWeatherDto.Main main;
        private List<OpenWeatherDto.Weather> weather;
        private OpenWeatherDto.Wind wind;

        public String getDtTxt() { return dtTxt; }
        public void setDtTxt(String dtTxt) { this.dtTxt = dtTxt; }
        public OpenWeatherDto.Main getMain() { return main; }
        public void setMain(OpenWeatherDto.Main main) { this.main = main; }
        public List<OpenWeatherDto.Weather> getWeather() { return weather; }
        public void setWeather(List<OpenWeatherDto.Weather> weather) { this.weather = weather; }
        public OpenWeatherDto.Wind getWind() { return wind; }
        public void setWind(OpenWeatherDto.Wind wind) { this.wind = wind; }
    }
}
