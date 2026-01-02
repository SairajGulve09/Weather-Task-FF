package com.task.weather.controller;


import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.task.weather.model.WeatherResponse;
import com.task.weather.service.WeatherService;

@RestController
@RequestMapping("/api/weather")
@CrossOrigin(origins = "http://localhost:3000") 
public class WeatherController {

    @Autowired
    private WeatherService weatherService;
    
    private List<String> recentCities = new ArrayList<>();

    @GetMapping
    public ResponseEntity<?> getWeather(@RequestParam("city") String city) {
        if (city == null || city.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("City name cannot be empty");
        }

        try {
            WeatherResponse response = weatherService.getWeather(city);
            addToRecent(city);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/recent")
    public ResponseEntity<List<String>> getRecentCities() {
        return ResponseEntity.ok(recentCities);
    }

    private void addToRecent(String city) {
        
        String formattedCity = city.substring(0, 1).toUpperCase() + city.substring(1).toLowerCase();
        recentCities.remove(formattedCity);
        recentCities.add(0, formattedCity);
        if (recentCities.size() > 5) {
            recentCities.remove(recentCities.size() - 1);
        }
    }
}
