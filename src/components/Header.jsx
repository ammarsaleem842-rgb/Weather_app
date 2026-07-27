import React, { useState } from 'react';
import { useWeather } from '../context/WeatherContext';
import { formatFullDate } from '../utils/weatherUtils';

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" strokeWidth="2">
    <circle cx="12" cy="10" r="3"/>
    <path d="M12 2a8 8 0 00-8 8c0 5.25 8 14 8 14s8-8.75 8-14a8 8 0 00-8-8z"/>
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" width="15" height="15" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

export default function Header() {
  const { location, currentWeather, searchCity } = useWeather();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      searchCity(searchValue);
      setSearchValue('');
      setIsSearchOpen(false);
    }
  };

  const todayStr = currentWeather ? formatFullDate(currentWeather.dt, currentWeather.timezone) : '';

  return (
    <div className="header">
      <div className="header-location">
        <PinIcon />
        <div className="header-location-info">
          <h2>{location ? `${location.name}, ${location.country}` : 'Loading...'}</h2>
          <p>{todayStr}</p>
        </div>
      </div>
      <div className="header-actions">
        {isSearchOpen ? (
          <form onSubmit={handleSearchSubmit} style={{ display: 'flex' }}>
            <input 
              type="text" 
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search city..." 
              autoFocus
              style={{
                height: '36px',
                borderRadius: '10px',
                border: '1px solid var(--border)',
                background: 'var(--search-bg)',
                color: 'var(--text-primary)',
                padding: '0 12px',
                marginRight: '8px',
                outline: 'none'
              }}
            />
          </form>
        ) : null}
        
        <button 
          className="header-search-btn" 
          title="Search" 
          onClick={() => setIsSearchOpen(!isSearchOpen)}
        >
          <SearchIcon />
        </button>
        <button className="download-btn">Download App</button>
      </div>
    </div>
  );
}
