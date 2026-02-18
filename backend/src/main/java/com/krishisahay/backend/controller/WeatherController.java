package com.krishisahay.backend.controller;

import org.springframework.web.bind.annotation.*;
import com.krishisahay.backend.service.WeatherService;

@RestController
@RequestMapping("/api/weather")
@CrossOrigin(origins = "http://localhost:5173")
public class WeatherController {

    private final WeatherService weatherService;

    // MANUAL constructor (no Lombok)
    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping
    public String getWeather(@RequestParam String city) {
        return weatherService.getWeather(city);
    }
}