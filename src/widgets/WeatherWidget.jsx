import { MapPin, RefreshCw } from 'lucide-react';

import WidgetCard from '../components/WidgetCard';
import { useWeather } from '../hooks/useWeather';
import { getWeatherInfo } from '../utils/weather';

function WeatherWidget() {
  const { weather, loading, error } = useWeather();

  if (loading) {
    return (
      <WidgetCard title="天气">
        <div className="flex h-40 items-center justify-center">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <RefreshCw size={16} className="animate-spin" />
            正在加载天气…
          </div>
        </div>
      </WidgetCard>
    );
  }

  if (error) {
    return (
      <WidgetCard title="天气">
        <div className="flex h-40 flex-col items-center justify-center text-center">
          <span className="text-3xl">🌧️</span>

          <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            无法加载天气
          </p>

          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            {error}
          </p>
        </div>
      </WidgetCard>
    );
  }

  if (!weather) {
    return (
      <WidgetCard title="天气">
        <div className="flex h-40 items-center justify-center text-sm text-slate-400">
          暂无天气数据。
        </div>
      </WidgetCard>
    );
  }

  const weatherInfo = getWeatherInfo(weather.weatherCode);

  return (
    <WidgetCard title="天气" className="md:col-span-1 xl:col-span-1">
      <div className="flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin size={14} />

              <span>{weather.city}</span>
            </div>

            <div className="mt-4 text-5xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
              {Math.round(weather.temperature)}°
            </div>
          </div>

          <div className="text-5xl">{weatherInfo.icon}</div>
        </div>

        <div className="mt-4">
          <p className="font-medium text-slate-700 dark:text-slate-300">
            {weatherInfo.label}
          </p>

          <p className="mt-1 text-sm text-slate-400">
            体感 {Math.round(weather.apparentTemperature)}°
          </p>
        </div>
      </div>
    </WidgetCard>
  );
}

export default WeatherWidget;
