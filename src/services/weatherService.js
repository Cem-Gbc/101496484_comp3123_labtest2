import axios from 'axios';
import { from, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';

const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const api = axios.create({ baseURL: BASE_URL });

export const iconUrl = (code, size = '@2x') =>
  `https://openweathermap.org/img/wn/${code}${size}.png`;

export const kelvinToC = (k) => Math.round(k - 273.15);

// Current weather: /weather?q={city}&appid={key}
export function getCurrentWeather(city) {
  return api.get('/weather', { params: { q: city, appid: API_KEY } }).then((r) => r.data);
}

// 5 day / 3 hour forecast: /forecast?q={city}&appid={key}
export function getForecast(city) {
  return api.get('/forecast', { params: { q: city, appid: API_KEY } }).then((r) => r.data);
}

// Picks one entry per day (closest to 12:00) for the next 5 days
function toDaily(forecast) {
  const days = {};
  forecast.list.forEach((item) => {
    const date = item.dt_txt.split(' ')[0];
    const hour = Number(item.dt_txt.split(' ')[1].slice(0, 2));
    if (!days[date] || Math.abs(hour - 12) < Math.abs(days[date].hour - 12)) {
      days[date] = { ...item, hour };
    }
  });
  return Object.values(days).slice(0, 5);
}

// RxJS observable that emits { current, forecast } for a city
export function weather$(city) {
  return forkJoin({
    current: from(getCurrentWeather(city)),
    forecast: from(getForecast(city)).pipe(map(toDaily)),
  });
}

export const hasApiKey = Boolean(API_KEY);
