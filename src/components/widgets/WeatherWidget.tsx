'use client';

import React, { useEffect, useState } from 'react';
import { fetchWeather, WeatherData } from '@/lib/weather';
import { getSettings } from '@/lib/settings';

const WeatherWidget: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWeather = async () => {
      setLoading(true);
      const settings = getSettings();
      const data = await fetchWeather(settings.weatherLocation.lat, settings.weatherLocation.lon);
      setWeather(data);
      setLoading(false);
    };

    loadWeather();

    // Refresh every 10 minutes
    const interval = setInterval(loadWeather, 600000);
    return () => clearInterval(interval);
  }, []);

  if (loading || !weather) {
    return (
      <div className="widget-card animate-pulse">
        <div className="h-8 bg-white/10 rounded w-3/4 mb-4"></div>
        <div className="h-24 bg-white/10 rounded"></div>
      </div>
    );
  }

  return (
    <div className="widget-card">
      <h2 className="widget-title">🌤️ Weather</h2>
      <div className="space-y-6">
        <div className="flex items-center gap-6">
          <div>
            <p className="text-gray-300 text-sm font-medium mb-1">{weather.location}</p>
            <p className="text-6xl font-bold text-blue-200">{weather.temp}°</p>
          </div>
          <div className="flex-1">
            <p className="text-lg text-purple-300 font-semibold mb-2">{weather.condition}</p>
            <p className="text-gray-400 text-sm">Feels like {weather.feelsLike}°C</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="widget-stat">
            <p className="text-gray-400 text-xs uppercase font-semibold mb-2">Humidity</p>
            <p className="text-2xl font-bold text-blue-200">{weather.humidity}%</p>
          </div>
          <div className="widget-stat">
            <p className="text-gray-400 text-xs uppercase font-semibold mb-2">Wind</p>
            <p className="text-2xl font-bold text-blue-200">{weather.windSpeed} km/h</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
