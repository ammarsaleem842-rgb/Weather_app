import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { getWeatherEmoji, formatDay } from '../utils/weatherUtils';

export default function WeeklyForecast() {
  const { dailyForecast, currentWeather } = useWeather();

  if (!dailyForecast || !currentWeather) return null;

  // The dailyForecast could be from 16-day api or aggregated from 5-day api
  // We want to display 7 items
  const slots = dailyForecast.list.slice(0, 7).map((item, index) => {
    // If we aggregated from 3-hourly, it might lack 'city', so we use currentWeather timezone
    const timezone = dailyForecast.city ? dailyForecast.city.timezone : currentWeather.timezone;
    
    // For free 5-day API fallback, pop is 0-1
    // For paid 16-day API, pop might also be 0-1
    const popPct = item.pop !== undefined ? Math.round(item.pop * 100) : 0;
    const rain = popPct > 20 ? `${popPct}%` : null;

    // Support both formats of data (standard daily vs our manual aggregation)
    const high = Math.round(item.temp.max);
    const low = Math.round(item.temp.min);
    const weather = item.weather && item.weather.length > 0 ? item.weather[0] : null;
    const icon = weather ? getWeatherEmoji(weather.icon) : '☁️';
    
    const dayStr = index === 0 ? formatDay(item.dt, timezone) : formatDay(item.dt, timezone); // We can just use the actual day name
    
    return {
      day: dayStr,
      icon: icon,
      high: `${high}°`,
      low: `${low}°`,
      rain: rain,
      today: index === 0
    };
  });

  // If there are less than 7 days (e.g., 5-day forecast), fill with placeholders or just render what we have
  return (
    <div className="forecast-card">
      <div className="weekly-grid">
        {slots.map((item, i) => (
          <div key={i} className={`weekly-item${item.today ? ' today' : ''}`}>
            <span className="weekly-day">{item.day}</span>
            <span className="weekly-icon" style={{ marginTop: item.rain ? '12px' : '2px' }}>
              {item.icon}
            </span>
            {item.rain && <span className="weekly-rain-pct">{item.rain}</span>}
            <span className="weekly-high">{item.high}</span>
            <span className="weekly-low">{item.low}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
