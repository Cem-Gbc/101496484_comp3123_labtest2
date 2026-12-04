import { useEffect, useMemo, useState } from 'react';
import { Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter, switchMap, tap, catchError, map } from 'rxjs/operators';
import { weather$ } from '../services/weatherService';

// Custom hook: city search stream built with RxJS
export default function useWeather(initialCity) {
  const [city, setCity] = useState(initialCity);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // one Subject for the whole lifetime of the component
  const search$ = useMemo(() => new Subject(), []);

  useEffect(() => {
    const sub = search$
      .pipe(
        map((c) => c.trim()),
        filter((c) => c.length > 0),
        debounceTime(400),
        distinctUntilChanged(),
        tap(() => { setLoading(true); setError(''); }),
        switchMap((c) =>
          weather$(c).pipe(
            catchError((err) => {
              const msg = err?.response?.status === 404
                ? `City "${c}" not found. Try another name.`
                : err?.response?.status === 401
                  ? 'Invalid or inactive API key.'
                  : 'Could not load weather data. Check your connection.';
              setError(msg);
              return of(null);
            })
          )
        )
      )
      .subscribe((result) => {
        if (result) setData(result);
        setLoading(false);
      });
    return () => sub.unsubscribe(); // cleanup on unmount
  }, [search$]);

  // fetch whenever the city changes (also runs on first load)
  useEffect(() => {
    search$.next(city);
  }, [city, search$]);

  return { city, setCity, data, loading, error };
}
