export const getWeatherEmoji = (iconCode) => {
  const iconMap = {
    '01d': '☀️', '01n': '🌙',
    '02d': '⛅', '02n': '☁️',
    '03d': '☁️', '03n': '☁️',
    '04d': '☁️', '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️',
    '10d': '🌦️', '10n': '🌧️',
    '11d': '⛈️', '11n': '⛈️',
    '13d': '❄️', '13n': '❄️',
    '50d': '🌫️', '50n': '🌫️'
  };
  return iconMap[iconCode] || '☁️';
};

export const getWindDirection = (degree) => {
  if (degree >= 337.5 || degree < 22.5) return 'North';
  if (degree >= 22.5 && degree < 67.5) return 'Northeast';
  if (degree >= 67.5 && degree < 112.5) return 'East';
  if (degree >= 112.5 && degree < 157.5) return 'Southeast';
  if (degree >= 157.5 && degree < 202.5) return 'South';
  if (degree >= 202.5 && degree < 247.5) return 'Southwest';
  if (degree >= 247.5 && degree < 292.5) return 'West';
  if (degree >= 292.5 && degree < 337.5) return 'Northwest';
  return 'Unknown';
};

export const getAQIInfo = (aqi) => {
  switch (aqi) {
    case 1: return { label: 'Good', color: '#4caf50' };
    case 2: return { label: 'Fair', color: '#8bc34a' };
    case 3: return { label: 'Moderate', color: '#ffeb3b' };
    case 4: return { label: 'Poor', color: '#ff9800' };
    case 5: return { label: 'Very Poor', color: '#f44336' };
    default: return { label: 'Unknown', color: '#9e9e9e' };
  }
};

export const formatTime = (timestamp, timezoneOffset) => {
  // Convert UTC timestamp and adjust for timezone offset
  const date = new Date((timestamp + timezoneOffset) * 1000);
  let hours = date.getUTCHours();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  return `${hours} ${ampm}`;
};

export const formatDay = (timestamp, timezoneOffset) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return days[date.getUTCDay()];
};

export const formatFullDate = (timestamp, timezoneOffset) => {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${days[date.getUTCDay()]}, ${months[date.getUTCMonth()]} ${date.getUTCDate()}`;
};
