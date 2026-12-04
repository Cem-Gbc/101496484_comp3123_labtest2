import { iconUrl, kelvinToC } from '../services/weatherService';

export default function Forecast({ days }) {
  return (
    <div className="forecast">
      {days.map((d) => (
        <div className="fday" key={d.dt}>
          <span>{new Date(d.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}</span>
          <img src={iconUrl(d.weather[0].icon)} alt={d.weather[0].description} />
          <strong>{kelvinToC(d.main.temp)}°C</strong>
        </div>
      ))}
    </div>
  );
}
