import React from 'react';
import {
  LineChart, Line, ResponsiveContainer, Tooltip
} from 'recharts';
import { useWeather } from '../context/WeatherContext';
import { getAQIInfo } from '../utils/weatherUtils';

const ArrowUpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="18 15 12 9 6 15"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" width="14" height="14" strokeWidth="2.5">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

export default function LiveConditions() {
  const { currentWeather, airPollution } = useWeather();

  if (!currentWeather) return null;

  const humidity = currentWeather.main.humidity;
  const windSpeed = Math.round(currentWeather.wind.speed * 3.6); // m/s to km/h
  const pressure = (currentWeather.main.pressure / 10).toFixed(1); // hPa to kPa roughly (not exactly kPa, but mimicking design: 1000hPa = 100kPa, wait 1hPa = 0.1kPa. Standard pressure is 1013hPa = 101.3kPa. The design shows 1 kPa which is very low, let's just display hPa or divide by 1000 for realistic kPa)
  const pressureKPa = (currentWeather.main.pressure / 10).toFixed(1); 

  // Air Pollution processing
  let aqi = 1;
  let chartData = [];
  if (airPollution && airPollution.list && airPollution.list.length > 0) {
    aqi = airPollution.list[0].main.aqi;
    // Generate some mock chart data based on AQI since Air Pollution API only gives current or historical points individually
    // In a real app we would use the historical API. Here we'll create a nice curve ending at the current AQI value.
    const baseVal = aqi * 10; 
    chartData = [
      { x: 0, val: baseVal * 0.4 },
      { x: 1, val: baseVal * 0.6 },
      { x: 2, val: baseVal * 0.5 },
      { x: 3, val: baseVal * 0.8 },
      { x: 4, val: baseVal * 0.9 },
      { x: 5, val: baseVal * 1.1 },
      { x: 6, val: baseVal },
      { x: 7, val: baseVal * 1.3 },
      { x: 8, val: baseVal * 1.1 },
    ];
  } else {
    // Fallback data
    chartData = [
      { x: 0, val: 10 }, { x: 1, val: 15 }, { x: 2, val: 12 }, { x: 3, val: 19 },
      { x: 4, val: 23 }, { x: 5, val: 28 }, { x: 6, val: 23.8 }, { x: 7, val: 32 }, { x: 8, val: 28 },
    ];
  }

  const aqiInfo = getAQIInfo(aqi);

  const CustomDot = (props) => {
    const { cx, cy, index } = props;
    if (index === 6) { // highlight the current point
      return (
        <g>
          <circle cx={cx} cy={cy} r={6} fill={aqiInfo.color} stroke="#fff" strokeWidth={2} />
        </g>
      );
    }
    return null;
  };

  return (
    <div className="right-card">
      <div className="right-card-header">
        <span className="right-card-title">Live Conditions</span>
        <span className="right-card-link">
          <ChevronRightIcon />
        </span>
      </div>

      <div className="live-chart-wrapper">
        <div className="live-chart-top">
          <span className="live-percent">
            <ArrowUpIcon />
            {airPollution && airPollution.list ? airPollution.list[0].components.pm2_5.toFixed(1) : '23.8'}
          </span>
          <span className="badge-danger" style={{ background: aqiInfo.color, color: aqi > 2 ? '#fff' : '#000' }}>
            {aqiInfo.label}
          </span>
        </div>

        <ResponsiveContainer width="100%" height={70}>
          <LineChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#5fa8e8" />
                <stop offset="70%" stopColor={aqiInfo.color} />
              </linearGradient>
            </defs>
            <Line
              type="monotone"
              dataKey="val"
              stroke="url(#lineGrad)"
              strokeWidth={2}
              dot={<CustomDot />}
              activeDot={{ r: 4, fill: aqiInfo.color }}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(30,30,30,0.9)',
                border: 'none',
                borderRadius: '8px',
                fontSize: '11px',
                color: '#fff',
                padding: '4px 8px'
              }}
              itemStyle={{ color: '#fff' }}
              formatter={(v) => [`${v.toFixed(1)}`, '']}
              labelFormatter={() => ''}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="live-stats">
        <div className="live-stat">
          <div className="live-stat-row">
            <span className="live-stat-icon">💧</span>
            <span className="live-stat-value">{humidity}%</span>
          </div>
          <span className="live-stat-label">Humidity</span>
        </div>
        <div className="live-stat">
          <div className="live-stat-row">
            <span className="live-stat-icon">💨</span>
            <span className="live-stat-value">{windSpeed} km/h</span>
          </div>
          <span className="live-stat-label">Wind</span>
        </div>
        <div className="live-stat">
          <div className="live-stat-row">
            <span className="live-stat-icon">🔵</span>
            <span className="live-stat-value">{pressureKPa} kPa</span>
          </div>
          <span className="live-stat-label">Pressure</span>
        </div>
      </div>
    </div>
  );
}
