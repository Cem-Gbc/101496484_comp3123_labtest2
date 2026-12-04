# 101496484_comp3123_labtest2 – Weather App

**Student:** Cem Dudu (101496484) · COMP 3123 Full Stack Development I · Lab Test 2

**Live app:** https://101496484comp3123labtest2.vercel.app
**GitHub:** https://github.com/Cem-Gbc/101496484_comp3123_labtest2

## Description
A React weather app that shows the current weather and a 5-day forecast for any city.
The user can type a city into the search bar or click one of the quick city buttons.
The background theme changes with the weather condition (clear, clouds, rain, snow, mist).

## API used
**OpenWeatherMap** (free plan)
- Current weather: `https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API key}`
- 5 day / 3 hour forecast: `https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API key}`
- Icons: `https://openweathermap.org/img/wn/{icon}@2x.png`

## Tech
- React (Vite), function components
- `useState` for city, data, loading and error state
- `useEffect` to fetch on first load and when the city changes
- Props to pass weather data from `App` to `CurrentWeather`, `WeatherDetails`, `Forecast` and `SearchBar`
- **RxJS**: a `Subject` holds the search terms; `debounceTime`, `distinctUntilChanged`, `switchMap` and `forkJoin` load the current weather and forecast together (`src/hooks/useWeather.js`, `src/services/weatherService.js`)
- **axios** for HTTP requests
- Google Font Poppins

## Data shown
Day, date, city, country, weather icon, temperature (°C), condition and description, feels like, min/max temp,
humidity, pressure, wind speed and direction, cloudiness, visibility, sea/ground level, sunrise, sunset,
coordinates and a 5-day forecast.

## Setup
```bash
git clone https://github.com/Cem-Gbc/101496484_comp3123_labtest2
cd 101496484_comp3123_labtest2
npm install
cp .env.example .env   # then put your OpenWeatherMap key in .env
npm run dev
```
On Vercel, add `VITE_OWM_API_KEY` under Project Settings → Environment Variables.

## Screenshots
### Home (Toronto)
![Home](screenshots/home.png)
### Search result
![Search](screenshots/search.png)
### City not found
![Error](screenshots/error.png)
### Postman – current weather
![Postman](screenshots/postman.png)

## Notes / assumptions
- Temperatures arrive in Kelvin and are converted to Celsius in the app.
- Day, date, sunrise and sunset use the city's own timezone from the API response.
- The forecast shows one entry per day (the one closest to 12:00).
- The API key is not committed; it is read from `.env`.
