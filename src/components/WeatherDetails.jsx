import { kelvinToC } from '../services/weatherService';

const time = (unix, tz) =>
  new Date((unix + tz) * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });

const compass = (deg) => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8];

export default function WeatherDetails({ weather }) {
  const { main, wind, clouds, sys, coord, visibility, timezone } = weather;
  const rows = [
    ['Feels like', `${kelvinToC(main.feels_like)} °C`],
    ['Min / Max temp', `${kelvinToC(main.temp_min)} °C / ${kelvinToC(main.temp_max)} °C`],
    ['Humidity', `${main.humidity} %`],
    ['Pressure', `${main.pressure} hPa`],
    ['Wind', `${(wind.speed * 3.6).toFixed(1)} km/h ${compass(wind.deg)} (${wind.deg}°)`],
    ['Cloudiness', `${clouds.all} %`],
    ['Visibility', `${(visibility / 1000).toFixed(1)} km`],
    ['Sea / Ground level', `${main.sea_level ?? main.pressure} / ${main.grnd_level ?? '-'} hPa`],
    ['Sunrise', time(sys.sunrise, timezone)],
    ['Sunset', time(sys.sunset, timezone)],
    ['Coordinates', `${coord.lat}, ${coord.lon}`],
  ];
  return (
    <div className="details">
      {rows.map(([k, v]) => (
        <div className="row" key={k}>
          <span>{k}</span>
          <span>{v}</span>
        </div>
      ))}
    </div>
  );
}
