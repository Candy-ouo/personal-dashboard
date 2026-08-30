import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';

export function useWeather() {
  const city = useStore((state) => state.city);

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchWeather() {
      try {
        setLoading(true);
        setError(null);

        // 第一步：根据城市名称获取经纬度
        const geoResponse = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            city,
          )}&count=1&language=en&format=json`,
        );

        if (!geoResponse.ok) {
          throw new Error('未找到该城市');
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
          throw new Error('城市不存在');
        }

        const location = geoData.results[0];

        // 第二步：根据经纬度获取天气
        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,apparent_temperature,weather_code&timezone=auto`,
        );

        if (!weatherResponse.ok) {
          throw new Error('获取天气失败');
        }

        const weatherData = await weatherResponse.json();

        if (cancelled) {
          return;
        }

        setWeather({
          city: location.name,
          temperature: weatherData.current.temperature_2m,
          apparentTemperature: weatherData.current.apparent_temperature,
          weatherCode: weatherData.current.weather_code,
          unit: weatherData.current_units.temperature_2m,
        });
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setWeather(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (city.trim()) {
      fetchWeather();
    } else {
      setWeather(null);
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [city]);

  return {
    weather,
    loading,
    error,
  };
}
