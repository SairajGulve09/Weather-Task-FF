package com.task.weather.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.caffeine.CaffeineCache;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import com.task.weather.model.WeatherResponse;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Service
public class WeatherService {

    @Value("${weather.api.key}")
    private String apiKey;

    @Value("${weather.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();
    
    
    
    @Autowired
    private CacheManager cacheManager;
    
    @Cacheable(value = "weatherCache", key = "#p0 != null ? #p0.toLowerCase() : 'unknown'")
    public WeatherResponse getWeather(String city) {
        String url = String.format("%s?q=%s&appid=%s&units=metric", apiUrl, city, apiKey);
        try {
            return restTemplate.getForObject(url, WeatherResponse.class);
        } catch (HttpClientErrorException e) {
            throw new RuntimeException("City not found or API error: " + e.getMessage());
        }
    }
 
 public List<String> getRecentSearches() {
     CaffeineCache cache = (CaffeineCache) cacheManager.getCache("weatherCache");
     if (cache != null) {
         Set<Object> keys = cache.getNativeCache().asMap().keySet();
         List<String> cities = new ArrayList<>();
         for (Object key : keys) {
             if (key instanceof String) {
                 cities.add(((String) key).toUpperCase());
             }
         }
         return cities;
     }
     return new ArrayList<>();
 }
}
