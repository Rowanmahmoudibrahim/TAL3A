"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function SpotsMapInner({ spots = [] }) {
  const t = useTranslations("Map");
  const locale = useLocale();
  const ar = locale === "ar";

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const mappedSpots = spots.filter((spot) => {
    const lat = Number(spot.latitude ?? spot.lat);
    const lng = Number(spot.longitude ?? spot.lng);

    return (
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= 31.0 &&
      lat <= 31.5 &&
      lng >= 29.5 &&
      lng <= 30.3
    );
  });

  return (
    <section className="space-y-5">
      <div>
        <p className="mx-4 text-xs font-black tracking-widest text-royal-purple dark:text-white">
  {t("discover")}
</p>
        <p className="mx-3 mt-2 text-sm opacity-60">{t("subtitle")}</p>
      </div>

      <div
        dir="ltr"
        className="relative z-0 overflow-hidden rounded-3xl border border-royal-purple/20 shadow-card"
      >
        {mounted && (
          <MapContainer
            center={[31.2001, 29.9187]}
            zoom={12}
            scrollWheelZoom={true}
            className="h-[480px] w-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {mappedSpots.map((spot) => (
              <CircleMarker
                key={spot.id}
                center={[
                  Number(spot.latitude ?? spot.lat),
                  Number(spot.longitude ?? spot.lng),
                ]}
                radius={8}
                pathOptions={{
                  color: "#7936B5",
                  fillColor: "#FFB83F",
                  fillOpacity: 0.9,
                }}
              >
                <Popup>
                  <div
                    dir={ar ? "rtl" : "ltr"}
                    className="min-w-[160px]"
                  >
                    <strong>{ar ? spot.nameAr || spot.name : spot.name}</strong>
                    <p>
                      {(ar
                        ? spot.districtAr || spot.district
                        : spot.district) ||
                        spot.address ||
                        t("defaultArea")}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        spot.name + " Alexandria Egypt",
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t("directions")} ↗
                    </a>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        )}
      </div>

      <p className="text-xs opacity-60">
        {t("showing", { count: mappedSpots.length })}
      </p>
    </section>
  );
}