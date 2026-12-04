import { iconUrl, kelvinToC } from '../services/weatherService';

// local time of the city using the API's timezone offset (seconds)
const cityDate = (dt, tz) => new Date((dt + tz) * 1000);

export default function CurrentWeather({ weather }) {
  const d = cityDate(weather.dt, weather.timezone);
  const day = d.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
  const date = d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const w = weather.weather[0];

  return (
    <div className="current">
      <h2>{day}</h2>
      <p className="muted">{date}</p>
      <p className="muted">📍 {weather.name}, {weather.sys.country}</p>
      <img className="big-icon" src={iconUrl(w.icon, '@4x')} alt={w.description} />
      <div className="temp">{kelvinToC(weather.main.temp)}°C</div>
      <p className="cond">{w.main}</p>
      <p className="muted cap">{w.description}</p>
    </div>
  );
}
