import React from 'react';
import { useWeather } from '../context/WeatherContext';

const ChevronRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" width="14" height="14" strokeWidth="2.5">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

export default function RecentlySearched() {
  const { recentSearches, fetchAllData } = useWeather();

  const handleRecentClick = (lat, lon, name, country) => {
    fetchAllData(lat, lon, name, country);
  };

  return (
    <div className="right-card">
      <div className="right-card-header">
        <span className="right-card-title">Recently Searched</span>
        <span className="right-card-link">
          See All&nbsp;<ChevronRightIcon />
        </span>
      </div>

      <div className="recently-list">
        {recentSearches.length === 0 ? (
          <div style={{ color: 'var(--text-secondary)', fontSize: '12px', padding: '10px 0' }}>
            No recent searches
          </div>
        ) : (
          recentSearches.map((item, i) => (
            <div 
              key={`${item.lat}-${item.lon}-${i}`} 
              className="recently-item"
              onClick={() => handleRecentClick(item.lat, item.lon, item.name, item.country)}
            >
              <div className="recently-icon-wrap">
                <span style={{ fontSize: '20px' }}>{item.icon}</span>
              </div>
              <div className="recently-info">
                <div className="recently-city">{item.name}, {item.country}</div>
                {/* We don't save full condition text in local storage for simplicity, but could */}
                <div className="recently-condition">Historical</div>
              </div>
              <div className="recently-temp">{Math.round(item.temp)}°</div>
              {i === 0 && <span className="recently-dot" />}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
