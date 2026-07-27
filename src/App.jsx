import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import WeatherHero from './components/WeatherHero';
import HourlyForecast from './components/HourlyForecast';
import WeeklyForecast from './components/WeeklyForecast';
import LiveConditions from './components/LiveConditions';
import RecentlySearched from './components/RecentlySearched';
import { useWeather } from './context/WeatherContext';

function App() {
  const [theme, setTheme] = useState('dark');
  const { loading, error } = useWeather();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <div className="app-shell">
      <Sidebar theme={theme} toggleTheme={toggleTheme} />
      <div className="main-area">
        <Header />

        {loading ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
            Loading weather data...
          </div>
        ) : error ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f44336' }}>
            {error}
          </div>
        ) : (
          <div className="content-grid">
            {/* Left+center column */}
            <div className="left-col">
              <WeatherHero />
              <HourlyForecast />
              <WeeklyForecast />
            </div>
            {/* Right column */}
            <div className="right-col">
              <LiveConditions />
              <RecentlySearched />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
