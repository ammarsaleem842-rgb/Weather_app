import React, { createContext, useState, useEffect, useContext } from 'react';
import { weatherService } from '../services/weatherService';

const WeatherContext = createContext(null);

export const WeatherProvider = ({ children }) => {
  const [location, setLocation] = useState(null); // { lat, lon, name, country }
  const [currentWeather, setCurrentWeather] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState(null);
  const [dailyForecast, setDailyForecast] = useState(null);
  const [airPollution, setAirPollution] = useState(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);

  // Load recent searches from localStorage on init
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      try { setRecentSearches(JSON.parse(saved)); } catch(e) {}
    }
  }, []);

  const saveRecentSearch = (cityData, temp, icon) => {
    const newItem = {
      name: cityData.name,
      country: cityData.country,
      lat: cityData.lat,
      lon: cityData.lon,
      temp: temp,
      icon: icon
    };
    
    setRecentSearches(prev => {
      // Remove if exists
      const filtered = prev.filter(item => !(item.lat === newItem.lat && item.lon === newItem.lon));
      const updated = [newItem, ...filtered].slice(0, 5); // Keep last 5
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      return updated;
    });
  };

  const fetchAllData = async (lat, lon, name, country) => {
    setLoading(true);
    setError(null);
    try {
      const [current, hourly, daily, air] = await Promise.all([
        weatherService.fetchCurrentWeather(lat, lon),
        weatherService.fetchHourlyForecast(lat, lon),
        weatherService.fetchDailyForecast(lat, lon, 7),
        weatherService.fetchAirPollution(lat, lon)
      ]);

      setCurrentWeather(current);
      setHourlyForecast(hourly);
      setDailyForecast(daily);
      setAirPollution(air);
      setLocation({ lat, lon, name, country });
      
      // We don't save to recent search automatically on load, only on explicit search
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const searchCity = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const cityData = await weatherService.geocodeCity(cityName);
      await fetchAllData(cityData.lat, cityData.lon, cityData.name, cityData.country);
      
      // Fetch just enough to save the recent search temp/icon if needed, or wait for fetchAllData to complete
      // We can grab it from currentWeather state, but state updates are async. Let's do it directly.
      const current = await weatherService.fetchCurrentWeather(cityData.lat, cityData.lon);
      saveRecentSearch(cityData, current.main.temp, current.weather[0].icon);
    } catch (err) {
      setError(err.message || 'Failed to find city');
      setLoading(false);
    }
  };

  const loadDefaultLocation = async () => {
    // Default to Brooklyn, NY
    await fetchAllData(40.6782, -73.9442, 'Brooklyn', 'US');
  };

  useEffect(() => {
    loadDefaultLocation();
  }, []);

  return (
    <WeatherContext.Provider value={{
      location,
      currentWeather,
      hourlyForecast,
      dailyForecast,
      airPollution,
      loading,
      error,
      recentSearches,
      searchCity,
      fetchAllData
    }}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => useContext(WeatherContext);
