
"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale } from "next-intl";
import Image from "next/image";
import {
  Building2,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSun,
  Compass,
  Moon,
  RefreshCw,
  Snowflake,
  Sun,
} from "lucide-react";

const FORECAST_ENDPOINT =
  "https://api.open-meteo.com/v1/forecast?latitude=31.2001&longitude=29.9187" +
  "&current=temperature_2m,apparent_temperature,relative_humidity_2m,surface_pressure,weather_code,wind_speed_10m,is_day" +
  "&hourly=temperature_2m,weather_code,precipitation_probability,wind_speed_10m,is_day" +
  "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset" +
  "&timezone=Africa%2FCairo&forecast_days=7";

const COPY = {
  en: {
    locale: "en-US",
    dir: "ltr",
    brand: "Tal3a",
    city: "Alexandria, Egypt",
    currentLabel: "Current weather",
    upcomingDays: "Next 6 days",
    outingModeLabel: "Outing recommendation",
    outdoorBadge: "Go Outdoor",
    indoorBadge: "Stay Indoor",
    outdoorTitle: "Outdoor outing fits best",
    outdoorReason:
      "Calm winds, low rain risk, and pleasant temperatures around Alexandria.",
    indoorTitle: "Indoor outing fits better",
    indoorReason:
      "Rain chance or stronger coastal gusts make an indoor spot more comfortable.",
    metricsTitle: "Alexandria atmosphere",
    feelsLike: "Feels like",
    humidity: "Humidity",
    pressure: "Pressure",
    wind: "Wind speed",
    sunrise: "Sunrise",
    sunset: "Sunset",
    hourlyTitle: "Hourly forecast",
    now: "Now",
    kmh: "km/h",
    hpa: "hPa",
    loading: "Loading Alexandria forecast...",
    errorTitle: "Forecast unavailable",
    errorText: "Couldn't load Alexandria weather right now.",
    retry: "Retry",
    conditions: {
      clear: "Clear Sky",
      partly: "Partly Cloudy",
      cloudy: "Cloudy",
      fog: "Foggy",
      rain: "Rainy",
      snow: "Snowy",
      storm: "Thunderstorm",
    },
  },

  ar: {
    locale: "ar-EG",
    dir: "rtl",
    brand: "طلعة",
    city: "الإسكندرية، مصر",
    currentLabel: "الطقس الحالي",
    upcomingDays: "الـ 6 أيام القادمة",
    outingModeLabel: "اقتراح الخروجة",
    outdoorBadge: "خروجة خارجية",
    indoorBadge: "خروجة داخلية",
    outdoorTitle: "الجو مناسب للخروج",
    outdoorReason:
      "الرياح هادئة، وفرصة سقوط الأمطار منخفضة، ودرجات الحرارة مناسبة في الإسكندرية.",
    indoorTitle: "الخروجة الداخلية أفضل",
    indoorReason:
      "احتمالية سقوط الأمطار أو نشاط الرياح الساحلية تجعل الأماكن المغلقة أكثر راحة.",
    metricsTitle: "أجواء الإسكندرية",
    feelsLike: "المحسوسة",
    humidity: "الرطوبة",
    pressure: "الضغط الجوي",
    wind: "سرعة الرياح",
    sunrise: "شروق الشمس",
    sunset: "غروب الشمس",
    hourlyTitle: "توقعات الساعات القادمة",
    now: "الآن",
    kmh: "كم/س",
    hpa: "هكتوباسكال",
    loading: "جاري تحميل توقعات الطقس في الإسكندرية...",
    errorTitle: "الطقس غير متاح حاليًا",
    errorText: "تعذر تحميل بيانات الطقس في الإسكندرية. حاول مرة أخرى.",
    retry: "إعادة المحاولة",
    conditions: {
      clear: "سماء صافية",
      partly: "غائم جزئيًا",
      cloudy: "غائم",
      fog: "شبورة أو ضباب",
      rain: "ممطر",
      snow: "ثلوج",
      storm: "عواصف رعدية",
    },
  },
};

function resolveCondition(code, isNight = false) {
  if (code === 0) {
    return isNight
      ? { key: "clear", Icon: Moon, accent: "text-[var(--color-sunny-gold)]" }
      : { key: "clear", Icon: Sun, accent: "text-[var(--color-sunny-gold)]" };
  }

  if (code === 1 || code === 2) {
    return isNight
      ? { key: "partly", Icon: CloudMoon, accent: "text-[var(--color-sunny-gold)]" }
      : { key: "partly", Icon: CloudSun, accent: "text-[var(--color-sunny-gold)]" };
  }

  if (code === 3) {
    return { key: "cloudy", Icon: Cloud, accent: "text-[var(--color-cream)]" };
  }

  if (code === 45 || code === 48) {
    return { key: "fog", Icon: CloudFog, accent: "text-[var(--color-cream)]/85" };
  }

  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    return { key: "rain", Icon: CloudRain, accent: "text-[var(--color-sunny-gold)]" };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { key: "snow", Icon: Snowflake, accent: "text-[var(--color-cream)]" };
  }

  if ([95, 96, 99].includes(code)) {
    return { key: "storm", Icon: CloudLightning, accent: "text-[var(--color-sunny-gold)]" };
  }

  return { key: "partly", Icon: CloudSun, accent: "text-[var(--color-sunny-gold)]" };
}

function getOutingRecommendation({ rainProb, windKmh, weatherCode, copy }) {
  const heavyRain =
    rainProb >= 55 ||
    [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(weatherCode);

  const strongWind = windKmh >= 32;

  if (heavyRain || strongWind) {
    return {
      isOutdoor: false,
      badge: copy.indoorBadge,
      title: copy.indoorTitle,
      reason: copy.indoorReason,
      Icon: Building2,
    };
  }

  return {
    isOutdoor: true,
    badge: copy.outdoorBadge,
    title: copy.outdoorTitle,
    reason: copy.outdoorReason,
    Icon: Compass,
  };
}

function formatCairoClock(dateOrIso, locale) {
  const date = dateOrIso instanceof Date ? dateOrIso : new Date(dateOrIso);

  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Africa/Cairo",
  }).format(date);
}

function formatCairoFullDate(dateObj, locale) {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "short",
    day: "numeric",
    timeZone: "Africa/Cairo",
  }).format(dateObj);
}

function formatShortDay(isoDate, locale) {
  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    timeZone: "Africa/Cairo",
  }).format(new Date(`${isoDate}T12:00:00+02:00`));
}

function findClosestSlotIndex(hourlyTimes) {
  const nowMs = Date.now();
  let bestIdx = 0;
  let bestDiff = Infinity;

  for (let i = 0; i < hourlyTimes.length; i++) {
    const ms = Date.parse(hourlyTimes[i]);

    if (Number.isNaN(ms)) continue;

    const diff = Math.abs(ms - nowMs);

    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }

  return bestIdx;
}

const purpleSurfaceStyle = {
  background:
    "linear-gradient(155deg, var(--color-dark-plum) 0%, var(--color-deep-purple) 52%, var(--color-royal-purple) 100%)",
  boxShadow: "var(--shadow-card)",
};
export default function Tal3aWeatherCard({ messages }) {
  const currentLocale = useLocale();
  const lang = currentLocale === "ar" ? "ar" : "en";

  const copy = (messages && messages[lang]) || COPY[lang] || COPY.en;

  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("loading");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 30 * 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchAlexandria = useCallback(
    async (silent = false) => {
      if (!silent) setStatus("loading");

      try {
        const res = await fetch(FORECAST_ENDPOINT);

        if (!res.ok) throw new Error("Failed to fetch forecast");

        const json = await res.json();

        const startIdx = findClosestSlotIndex(json.hourly.time);

        const hourlySlots = Array.from({ length: 6 }, (_, offset) => {
          const idx = Math.min(
            json.hourly.time.length - 1,
            startIdx + offset
          );

          return {
            timeIso: json.hourly.time[idx],
            label:
              offset === 0
                ? copy.now
                : formatCairoClock(json.hourly.time[idx], copy.locale),
            temp: Math.round(json.hourly.temperature_2m[idx]),
            code: json.hourly.weather_code[idx],
            night: json.hourly.is_day[idx] === 0,
          };
        });

        const nextDays = json.daily.time.slice(1, 7).map((dateStr, i) => ({
          dateStr,
          dayName: formatShortDay(dateStr, copy.locale),
          max: Math.round(json.daily.temperature_2m_max[i + 1]),
          min: Math.round(json.daily.temperature_2m_min[i + 1]),
          code: json.daily.weather_code[i + 1],
        }));

        setWeather({
          temp: Math.round(json.current.temperature_2m),
          feelsLike: Math.round(json.current.apparent_temperature),
          humidity: Math.round(json.current.relative_humidity_2m),
          pressure: Math.round(json.current.surface_pressure),
          windKmh: Math.round(json.current.wind_speed_10m ?? 0),
          rainProb: json.daily.precipitation_probability_max[0] ?? 0,
          code: json.current.weather_code,
          isNight: json.current.is_day === 0,
          sunrise: json.daily.sunrise[0],
          sunset: json.daily.sunset[0],
          hourlySlots,
          nextDays,
        });

        setStatus("ready");
      } catch (err) {
        console.error(err);

        if (!silent) setStatus("error");
      }
    },
    [copy.now, copy.locale]
  );

  useEffect(() => {
    fetchAlexandria();

    const timer = setInterval(() => fetchAlexandria(true), 10 * 60 * 1000);

    return () => clearInterval(timer);
  }, [fetchAlexandria]);

  if (status === "loading") {
    return (
      <div
        dir={copy.dir}
        style={{
          borderRadius: "var(--radius-card)",
          boxShadow: "var(--shadow-card)",
        }}
        className="mx-auto w-full max-w-7xl bg-[var(--color-deep-purple)] p-12 text-center text-sm text-[var(--color-cream)]/85"
      >
        {copy.loading}
      </div>
    );
  }

  if (status === "error" || !weather) {
    return (
      <div
        dir={copy.dir}
        style={{
          borderRadius: "var(--radius-card)",
          boxShadow: "var(--shadow-card)",
        }}
        className="mx-auto flex w-full max-w-7xl flex-col items-center gap-3 bg-[var(--color-deep-purple)] p-8 text-center text-[var(--color-cream)]"
      >
        <h3 className="font-heading text-lg font-semibold">
          {copy.errorTitle}
        </h3>

        <p className="text-xs text-[var(--color-cream)]/75">
          {copy.errorText}
        </p>

        <button
          type="button"
          onClick={() => fetchAlexandria()}
          style={{ borderRadius: "var(--radius-button)" }}
          className="mt-1 inline-flex items-center gap-2 bg-[var(--color-sunny-gold)] px-4 py-2 text-xs font-semibold text-[var(--color-dark-plum)] transition hover:opacity-90"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {copy.retry}
        </button>
      </div>
    );
  }

  void tick;

  const nowDate = new Date();
  const cairoTimeNow = formatCairoClock(nowDate, copy.locale);
  const cairoDateNow = formatCairoFullDate(nowDate, copy.locale);

  const cond = resolveCondition(weather.code, weather.isNight);
  const WeatherIcon = cond.Icon;

  const outing = getOutingRecommendation({
    rainProb: weather.rainProb,
    windKmh: weather.windKmh,
    weatherCode: weather.code,
    copy,
  });

  const OutingIcon = outing.Icon;

  const atmosphereItems = [
    { label: copy.feelsLike, value: `${weather.feelsLike}°` },
    { label: copy.humidity, value: `${weather.humidity}%` },
    { label: copy.pressure, value: `${weather.pressure} ${copy.hpa}` },
    { label: copy.wind, value: `${weather.windKmh} ${copy.kmh}` },
    {
      label: copy.sunrise,
      value: formatCairoClock(weather.sunrise, copy.locale),
    },
    {
      label: copy.sunset,
      value: formatCairoClock(weather.sunset, copy.locale),
    },
  ];

  return (
    <section
      dir={copy.dir}
      style={{ ...purpleSurfaceStyle, borderRadius: "var(--radius-card)" }}
      className="mx-auto w-full max-w-7xl border border-[var(--color-sunny-gold)]/20 p-4 text-[var(--color-cream)] sm:p-7"
    >
      <header className="mb-6 flex flex-col gap-3 border-b border-[var(--color-cream)]/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-[var(--color-sunny-gold)]/30 bg-[var(--color-dark-plum)]/70 p-1 sm:h-14 sm:w-14">
            <Image
              src="/logo.png"
              alt={copy.brand}
              fill
              sizes="56px"
              priority
              className="object-contain p-0.5"
            />
          </div>

          <div>
            <p className="text-xs font-medium text-[var(--color-sunny-gold)]">
              {copy.brand} · {copy.city}
            </p>

            <p className="mt-0.5 text-sm font-normal text-[var(--color-cream)]/85">
              {cairoDateNow}
            </p>
          </div>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[var(--color-cream)]/15 bg-[var(--color-dark-plum)]/65 px-3.5 py-2 text-xs font-semibold text-[var(--color-cream)] tabular-nums sm:text-sm">
          <span>{cairoTimeNow}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--color-cream)]/12 bg-[var(--color-dark-plum)]/45 p-5 sm:p-7 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-cream)]/65">
              {copy.currentLabel}
            </p>

            <div className="my-6 flex flex-col items-center justify-center text-center sm:my-8">
              <WeatherIcon
                className={`h-24 w-24 sm:h-28 sm:w-28 ${cond.accent}`}
                strokeWidth={1.45}
              />

              <p className="mt-3 text-base font-medium text-[var(--color-cream)]/95 sm:text-lg">
                {copy.conditions[cond.key]}
              </p>

              <p className="mt-2 font-heading text-6xl font-bold tracking-tight text-[var(--color-cream)] tabular-nums sm:text-7xl">
                {weather.temp}°
              </p>
            </div>
          </div>

          <div className="border-t border-[var(--color-cream)]/15 pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-cream)]/65">
              {copy.upcomingDays}
            </p>

            <div className="grid grid-cols-3 gap-2 text-center sm:grid-cols-6">
              {weather.nextDays.map((day) => {
                const dCond = resolveCondition(day.code, false);
                const DayIcon = dCond.Icon;

                return (
                  <div
                    key={day.dateStr}
                    className="flex flex-col items-center rounded-xl bg-[var(--color-cream)]/5 px-2 py-2.5"
                  >
                    <DayIcon
                      className={`h-4 w-4 ${dCond.accent}`}
                      strokeWidth={2}
                    />

                    <span className="mt-1.5 text-xs font-medium text-[var(--color-cream)]/90">
                      {day.dayName}
                    </span>

                    <span className="mt-1 text-xs font-semibold text-[var(--color-cream)] tabular-nums">
                      {day.max}°
                    </span>

                    <span className="text-[11px] text-[var(--color-cream)]/50 tabular-nums">
                      {day.min}°
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 lg:col-span-6">
          <div className="rounded-2xl border border-[var(--color-sunny-gold)]/35 bg-[var(--color-cream)] p-5 text-[var(--color-dark-plum)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-royal-purple)]">
                {copy.outingModeLabel}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  outing.isOutdoor
                    ? "bg-[var(--color-sunny-gold)] text-[var(--color-dark-plum)]"
                    : "bg-[var(--color-deep-purple)] text-[var(--color-cream)]"
                }`}
              >
                <OutingIcon className="h-3.5 w-3.5" />
                {outing.badge}
              </span>
            </div>

            <h3 className="mt-3 font-heading text-xl font-bold sm:text-2xl">
              {outing.title}
            </h3>

            <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-dark-plum)]/80 sm:text-sm">
              {outing.reason}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-cream)]/12 bg-[var(--color-dark-plum)]/45 p-5 sm:p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-cream)]/65">
              {copy.metricsTitle}
            </p>

            <div className="grid grid-cols-2 gap-x-6 divide-y divide-[var(--color-cream)]/10 sm:grid-cols-3">
              {atmosphereItems.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col py-2.5 text-xs sm:text-sm"
                >
                  <span className="text-[var(--color-cream)]/70">
                    {item.label}
                  </span>

                  <span className="mt-0.5 font-semibold text-[var(--color-cream)] tabular-nums">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-cream)]/12 bg-[var(--color-dark-plum)]/45 p-5 sm:p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-cream)]/65">
              {copy.hourlyTitle}
            </p>

            <div className="grid grid-cols-3 gap-2 text-center sm:grid-cols-6">
              {weather.hourlySlots.map((slot, idx) => {
                const sCond = resolveCondition(slot.code, slot.night);
                const SlotIcon = sCond.Icon;

                return (
                  <div
                    key={slot.timeIso + idx}
                    className="flex flex-col items-center rounded-xl bg-[var(--color-cream)]/5 px-2 py-2.5"
                  >
                    <SlotIcon
                      className={`h-4 w-4 ${sCond.accent}`}
                      strokeWidth={2}
                    />

                    <span className="mt-1.5 text-[11px] font-medium text-[var(--color-cream)]/90 tabular-nums">
                      {slot.label}
                    </span>

                    <span className="mt-1 text-xs font-semibold text-[var(--color-cream)] tabular-nums">
                      {slot.temp}°
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
