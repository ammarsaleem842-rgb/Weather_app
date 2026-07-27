import React from 'react';
import { useWeather } from '../context/WeatherContext';

export default function WeatherHero() {
  const { currentWeather } = useWeather();
  
  if (!currentWeather) return null;

  const temp = Math.round(currentWeather.main.temp);
  const condition = currentWeather.weather[0].main;
  const description = currentWeather.weather[0].description;
  const high = Math.round(currentWeather.main.temp_max);
  const low = Math.round(currentWeather.main.temp_min);

  return (
    <div className="weather-hero">
      {/* Stormy background: tries Unsplash, falls back to dark gradient */}
      <div className="weather-hero-bg" />
      <div className="weather-hero-overlay" />
      <div className="weather-hero-content">
        <div className="weather-hero-left">
          <div className="weather-temp">{temp}°</div>
          <div className="weather-condition">{condition}</div>
          <div className="weather-sub">with {description}</div>
          <div className="weather-hl">
            <span className="weather-hl-badge">H {high}°</span>
            <span className="weather-hl-badge">L {low}°</span>
          </div>
        </div>
        <div className="weather-hero-right">
          <div className="weather-hero-desc">
            With real time data and advanced technology, we provide reliable forecasts for any location around the world.
          </div>
        </div>
      </div>
    </div>
  );
}
