
"use client";

import { useEffect, useState } from "react";

const API_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=31.2001&longitude=29.9187&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,wind_speed_10m,precipitation_probability&daily=sunset&timezone=Africa%2FCairo&forecast_days=1";

const periods = [
  { label: "Morning", hour: 9 },
  { label: "Noon", hour: 13 },
  { label: "Sunset", hour: 18 },
  { label: "Night", hour: 22 },
];

function getWeatherInfo(code) {
  if (code === 0) return { text: "Clear Sky", icon: "☀️" };
  if ([1, 2].includes(code)) return { text: "Partly Cloudy", icon: "🌤️" };
  if (code === 3) return { text: "Cloudy", icon: "☁️" };
  if ([45, 48].includes(code)) return { text: "Foggy", icon: "🌫️" };
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
    return { text: "Rainy", icon: "🌧️" };
  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { text: "Snowy", icon: "❄️" };
  if ([95, 96, 99].includes(code))
    return { text: "Thunderstorm", icon: "⛈️" };

  return { text: "Comfortable Weather", icon: "🌤️" };
}

function getOutingAdvice(rain, wind, code) {
  if (rain >= 60)
    return {
      title: "Rain Expected",
      tip: "Take an umbrella with you. An indoor spot might be better.",
      icon: "🌧️",
    };

  if (wind >= 30)
    return {
      title: "Windy Weather",
      tip: "Choose a sheltered place and keep an eye on the wind.",
      icon: "🍃",
    };

  if ([0, 1, 2].includes(code) && rain < 30)
    return {
      title: "Perfect for Going Out",
      tip: "Enjoy the sunshine and take a walk by the Corniche!",
      icon: "☀️",
    };

  return {
    title: "Comfortable Weather",
    tip: "The weather looks comfortable for going out. Enjoy Alexandria!",
    icon: "🌿",
  };
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getWeather() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Weather request failed");

        const data = await response.json();

        const forecast = periods.map((period) => {
          let index = data.hourly.time.findIndex(
            (time) => Number(time.slice(11, 13)) === period.hour
          );

          if (index === -1) index = 0;

          return {
            ...period,
            temperature: Math.round(data.hourly.temperature_2m[index]),
            code: data.hourly.weather_code[index],
            wind: Math.round(data.hourly.wind_speed_10m[index]),
            rain: data.hourly.precipitation_probability[index] ?? 0,
          };
        });

        setWeather({
          currentTemp: Math.round(data.current.temperature_2m),
          feelsLike: Math.round(data.current.apparent_temperature),
          wind: Math.round(data.current.wind_speed_10m),
          currentCode: data.current.weather_code,
          sunset: data.daily.sunset[0],
          forecast,
        });
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    getWeather();
  }, []);

  if (loading)
    return (
      <div className="rounded-2xl bg-[var(--color-deep-purple)] p-10 text-center text-[var(--color-cream)]">
        Loading Alexandria weather...
      </div>
    );

  if (error || !weather)
    return (
      <div className="rounded-2xl bg-[var(--color-deep-purple)] p-10 text-center text-[var(--color-cream)]">
        Weather information is currently unavailable.
      </div>
    );

  const active = weather.forecast[selectedPeriod];
  const info = getWeatherInfo(weather.currentCode);
  const activeInfo = getWeatherInfo(active.code);
  const advice = getOutingAdvice(active.rain, active.wind, active.code);

  const sunsetTime = new Date(weather.sunset).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Africa/Cairo",
  });

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "Africa/Cairo",
  });

  return (
    <section className="mx-auto w-full max-w-6xl overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-royal-purple)]/15 bg-[var(--color-cream)] p-4 text-[var(--color-dark-plum)] shadow-[var(--shadow-card)] sm:p-6">

      {/* Header */}
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-deep-purple)]/15 pb-4">
        <div>
          <p className="text-xs font-semibold tracking-widest text-[var(--color-royal-purple)]">
            WEATHER TODAY
          </p>
          <h2 className="mt-1 font-heading text-2xl font-bold">
            Alexandria <span className="font-normal">· Corniche</span>
          </h2>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full bg-[var(--color-sunny-gold)] px-3 py-2 font-bold">
            ● LIVE WEATHER
          </span>
          <span className="text-[var(--color-deep-purple)]/60">{today}</span>
        </div>
      </header>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">

        {/* Main Weather */}
        <div className="relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-[var(--color-royal-purple)] to-[var(--color-deep-purple)] p-6 text-[var(--color-cream)] sm:p-9 lg:col-span-7">

          <div>
            <p className="text-xs tracking-widest text-white/60">
              ALEXANDRIA WEATHER
            </p>

            <h3 className="mt-5 font-heading text-4xl font-bold sm:text-5xl">
              Good day to <span className="text-[var(--color-sunny-gold)]">explore.</span>
            </h3>

            <p className="mt-3 text-sm text-white/70">
              A little sunshine makes everything better.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-4">
              <span className="font-heading text-8xl font-bold tracking-tighter sm:text-9xl">
                {weather.currentTemp}°
              </span>
              <span className="text-5xl">{info.icon}</span>
            </div>

            <h4 className="font-heading text-xl font-semibold">
              {info.text}
            </h4>
            <p className="mt-1 text-sm text-white/60">
              Current weather in Alexandria
            </p>
          </div>

          <div className="absolute -bottom-20 -right-10 h-52 w-52 rounded-full border-[35px] border-[var(--color-alex-blue)]/30" />
        </div>

        {/* Right Grid */}
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">

          {/* Feels Like */}
          <div className="flex min-h-[175px] flex-col justify-between rounded-[var(--radius-card)] bg-[var(--color-deep-purple)] p-5 text-[var(--color-cream)]">
            <p className="text-xs tracking-widest text-white/60">
              FEELS LIKE
            </p>
            <div>
              <p className="font-heading text-6xl font-bold">
                {weather.feelsLike}°
              </p>
              <p className="mt-3 border-t border-white/20 pt-3 text-sm">
                Wind · {weather.wind} km/h
              </p>
            </div>
          </div>

          {/* Tip */}
          <div className="flex min-h-[175px] flex-col justify-between rounded-[var(--radius-card)] bg-[var(--color-sunny-gold)] p-5 text-[var(--color-dark-plum)]">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-wider">YOUR OUTING TIP</p>
              <span className="text-2xl">{advice.icon}</span>
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold">
                {advice.title}
              </h4>
              <p className="mt-2 text-xs leading-5">
                {advice.tip}
              </p>
            </div>
          </div>

          {/* Sunset */}
          <div className="flex min-h-[155px] flex-col justify-between rounded-[var(--radius-card)] bg-[var(--color-royal-purple)] p-5 text-[var(--color-cream)]">
            <p className="text-xs tracking-widest text-white/65">SUNSET</p>
            <div>
              <span className="text-3xl">🌅</span>
              <h4 className="mt-2 font-heading text-2xl font-bold">
                {sunsetTime}
              </h4>
              <p className="text-xs text-white/65">Today's sunset</p>
            </div>
          </div>

          {/* Rain */}
          <div className="flex min-h-[155px] flex-col justify-between rounded-[var(--radius-card)] bg-[var(--color-alex-blue)] p-5 text-white">
            <p className="text-xs tracking-widest text-white/75">
              RAIN CHANCE
            </p>
            <div>
              <span className="text-3xl">🌧️</span>
              <h4 className="mt-2 font-heading text-4xl font-bold">
                {active.rain}%
              </h4>
              <p className="text-xs text-white/75">
                {active.rain < 30 ? "Low possibility" : "Rain possibility"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Forecast */}
      <div className="mt-3 rounded-[var(--radius-card)] bg-white/60 p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-heading text-2xl font-bold">
            Plan your day
          </h3>
          <span className="text-xs text-[var(--color-deep-purple)]/50">
            Today's forecast
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {weather.forecast.map((period, index) => {
            const periodInfo = getWeatherInfo(period.code);
            const isActive = selectedPeriod === index;

            return (
              <button
                key={period.label}
                onClick={() => setSelectedPeriod(index)}
                className={`rounded-xl p-4 text-center transition-all ${
                  isActive
                    ? "bg-[var(--color-deep-purple)] text-[var(--color-cream)]"
                    : "bg-[var(--color-cream)] text-[var(--color-dark-plum)] hover:bg-[var(--color-royal-purple)]/10"
                }`}
              >
                <p className="text-xs font-semibold">{period.label}</p>
                <p className="my-3 text-3xl">{periodInfo.icon}</p>
                <p className="font-heading text-2xl font-bold">
                  {period.temperature}°
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap justify-between gap-3 border-t border-[var(--color-deep-purple)]/10 pt-4 text-xs text-[var(--color-deep-purple)]/65">
          <span>{active.label} · {activeInfo.text}</span>
          <span>Wind · {active.wind} km/h</span>
          <span>Rain · {active.rain}%</span>
        </div>
      </div>

      <div className="mt-4 flex justify-between px-2 text-[10px] tracking-widest text-[var(--color-deep-purple)]/50">
        <span>ALEXANDRIA · EGYPT</span>
        <span>MADE FOR YOUR NEXT OUTING ✦</span>
      </div>
    </section>
  );
}
