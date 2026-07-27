import axios from 'axios';

const API_KEY = import.meta.env.VITE_OWM_API_KEY;

export const weatherService = {
  async fetchCurrentWeather(lat, lon) {
    if (!API_KEY) throw new Error("Missing OpenWeatherMap API key");
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );
    return response.data;
  },

  async fetchHourlyForecast(lat, lon) {
    if (!API_KEY) throw new Error("Missing OpenWeatherMap API key");
    // Fallback to standard 3-hour forecast if user doesn't have pro tier
    try {
      const response = await axios.get(
        `https://pro.openweathermap.org/data/2.5/forecast/hourly?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      return response.data;
    } catch (e) {
      console.warn("Pro hourly failed, falling back to 3-hour standard forecast.");
      const fallbackResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      return fallbackResponse.data;
    }
  },

  async fetchDailyForecast(lat, lon, cnt = 7) {
    if (!API_KEY) throw new Error("Missing OpenWeatherMap API key");
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast/daily?lat=${lat}&lon=${lon}&cnt=${cnt}&units=metric&appid=${API_KEY}`
      );
      return response.data;
    } catch (e) {
      console.warn("Daily forecast API failed (requires paid tier), simulating from 5-day forecast.");
      const fallbackResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      
      // Aggregate 3-hourly data into daily
      const dailyMap = new Map();
      fallbackResponse.data.list.forEach(item => {
        const date = new Date((item.dt + fallbackResponse.data.city.timezone) * 1000).getUTCDate();
        if (!dailyMap.has(date)) {
          dailyMap.set(date, {
            dt: item.dt,
            temp: { max: item.main.temp_max, min: item.main.temp_min },
            weather: item.weather,
            pop: item.pop
          });
        } else {
          const existing = dailyMap.get(date);
          existing.temp.max = Math.max(existing.temp.max, item.main.temp_max);
          existing.temp.min = Math.min(existing.temp.min, item.main.temp_min);
          if (item.pop > existing.pop) existing.pop = item.pop;
        }
      });
      return { list: Array.from(dailyMap.values()).slice(0, cnt) };
    }
  },

  async fetchAirPollution(lat, lon) {
    if (!API_KEY) throw new Error("Missing OpenWeatherMap API key");
    const response = await axios.get(
      `http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    );
    return response.data;
  },

  async geocodeCity(cityName) {
    if (!API_KEY) throw new Error("Missing OpenWeatherMap API key");
    const response = await axios.get(
      `https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${API_KEY}`
    );
    if (!response.data || response.data.length === 0) {
      throw new Error("City not found");
    }
    return response.data[0];
  }
};
