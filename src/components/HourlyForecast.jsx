import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { getWeatherEmoji, formatTime } from '../utils/weatherUtils';

export default function HourlyForecast() {
  const { hourlyForecast, currentWeather } = useWeather();

  if (!hourlyForecast || !currentWeather) return null;

  // We want exactly 8 slots. 
  // OWM 3-hour forecast returns a list of items every 3 hours.
  const slots = hourlyForecast.list.slice(0, 8).map((item, index) => {
    // Determine time label (first is "Now" if we pretend it's current, but standard API gives future time)
    // We'll use actual time for all, maybe "Now" for index 0 to match design intent.
    const timeStr = index === 0 ? 'Now' : formatTime(item.dt, hourlyForecast.city.timezone);
    
    // probability of precipitation (pop is 0 to 1)
    const popPct = Math.round(item.pop * 100);
    const rain = popPct > 20 ? `${popPct}%` : null;

    return {
      time: timeStr,
      icon: getWeatherEmoji(item.weather[0].icon),
      temp: `${Math.round(item.main.temp)}°`,
      rain: rain
    };
  });

  return (
    <div className="forecast-card">
      <div className="hourly-grid">
        {slots.map((item, i) => (
          <div key={i} className={`hourly-item${i === 0 ? ' now' : ''}`}>
            <span className="hourly-time">{item.time}</span>
            {item.rain && <span className="hourly-rain">{item.rain}</span>}
            <span className="hourly-icon" style={{ marginTop: item.rain ? '14px' : '2px' }}>
              {item.icon}
            </span>
            <span className="hourly-temp">{item.temp}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
