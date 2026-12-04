import './App.css';
import useWeather from './hooks/useWeather';
import { hasApiKey } from './services/weatherService';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';

// background theme changes with the weather condition
const themeFor = (main = '') => {
  const m = main.toLowerCase();
  if (m.includes('clear')) return 'clear';
  if (m.includes('cloud')) return 'clouds';
  if (m.includes('rain') || m.includes('drizzle') || m.includes('thunder')) return 'rain';
  if (m.includes('snow')) return 'snow';
  return 'mist';
};

export default function App() {
  const { setCity, data, loading, error } = useWeather('Toronto');
  const theme = data ? themeFor(data.current.weather[0].main) : 'clear';

  return (
    <div className={`app theme-${theme}`}>
      <h1>Weather <b>Forecast</b></h1>
      {!hasApiKey && <p className="error">Missing API key: set VITE_OWM_API_KEY in .env</p>}
      <SearchBar onSearch={setCity} loading={loading} />
      {error && <p className="error">{error}</p>}
      {data && (
        <div className="card">
          <CurrentWeather weather={data.current} />
          <div className="right">
            <WeatherDetails weather={data.current} />
            <Forecast days={data.forecast} />
          </div>
        </div>
      )}
      {loading && !data && <p className="muted">Loading...</p>}
      <footer>Data from OpenWeatherMap · Cem Dudu · 101496484 · COMP3123 Lab Test 2</footer>
    </div>
  );
}
