
"use client";

import { useEffect, useState } from "react";

function weatherDescription(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2].includes(code)) return "Mostly clear";
  if (code === 3) return "Cloudy";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55, 61, 63, 65].includes(code)) return "Rainy";
  if ([71, 73, 75].includes(code)) return "Snow";
  if ([80, 81, 82].includes(code)) return "Rain showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Variable weather";
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getWeather() {
      try {
        const url =
          "https://api.open-meteo.com/v1/forecast" +
          "?latitude=31.2001" +
          "&longitude=29.9187" +
          "&current=temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m" +
          "&hourly=precipitation_probability" +
          "&timezone=Africa%2FCairo" +
          "&forecast_days=1";

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Weather request failed");
        }

        const data = await response.json();

        setWeather({
          temperature: data.current.temperature_2m,
          feelsLike: data.current.apparent_temperature,
          wind: data.current.wind_speed_10m,
          rain: data.current.precipitation,
          rainChance: Math.max(
            ...data.hourly.precipitation_probability.slice(0, 6)
          ),
          description: weatherDescription(data.current.weather_code),
          time: data.current.time
        });
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    getWeather();
  }, []);

  const rainy = weather && weather.rainChance >= 40;

  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-deep-purple to-royal-purple p-6 text-white shadow-card sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-white/60">
            LIVE WEATHER
          </p>
          <h2 className="mt-2 text-2xl font-black">
            Alexandria Today
          </h2>
          <p className="mt-1 text-sm text-white/70">
            Real-time weather conditions
          </p>
        </div>

        <span className="text-5xl">
          {loading ? "⌛" : rainy ? "🌧️" : "🌤️"}
        </span>
      </div>

      {loading ? (
        <p className="mt-8 text-sm text-white/70">
          Checking current weather...
        </p>
      ) : error ? (
        <p className="mt-8 text-sm text-white/70">
          Weather information is temporarily unavailable.
        </p>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
            <div>
              <p className="text-xs text-white/60">Temperature</p>
              <p className="mt-2 text-3xl font-black">
                {Math.round(weather.temperature)}°C
              </p>
            </div>

            <div>
              <p className="text-xs text-white/60">Feels like</p>
              <p className="mt-2 text-3xl font-black">
                {Math.round(weather.feelsLike)}°C
              </p>
            </div>

            <div>
              <p className="text-xs text-white/60">Rain chance</p>
              <p className="mt-2 text-3xl font-black">
                {weather.rainChance}%
              </p>
            </div>

            <div>
              <p className="text-xs text-white/60">Wind speed</p>
              <p className="mt-2 text-3xl font-black">
                {weather.wind} km/h
              </p>
            </div>
          </div>

          <div className="mt-7 rounded-2xl bg-white/10 p-5">
            <p className="font-bold">
              {weather.description}
            </p>

            <p className="mt-2 text-sm leading-6 text-white/75">
              {rainy
                ? "Rain may affect outdoor plans. Indoor places are worth considering."
                : "Conditions may be suitable for outdoor plans. Check local conditions before heading out."}
            </p>

            <p className="mt-3 text-xs text-white/50">
              Updated: {weather.time.replace("T", " ")}
            </p>
          </div>
        </>
      )}

      <p className="mt-5 text-[10px] text-white/50">
        Weather data: Open-Meteo · CC BY 4.0
      </p>
    </section>
  );
}
