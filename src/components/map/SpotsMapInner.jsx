
"use client";

import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function SpotsMapInner({ spots = [] }) {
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
        <p className="text-xs font-black tracking-widest ml-4 text-royal-purple">
          DISCOVER THE CITY
        </p>
        <h2 className="mt-2 text-3xl ml-3 font-black">
          Explore Alexandria Map 
        </h2>
        <p className="mt-2 ml-3 text-sm opacity-60">
          Find places and explore their locations across Alexandria.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-royal-purple/20 shadow-card">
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
                Number(spot.longitude ?? spot.lng)
              ]}
              radius={8}
              pathOptions={{
                color: "#7936B5",
                fillColor: "#FFB83F",
                fillOpacity: 0.9
              }}
            >
              <Popup>
                <div className="min-w-[160px]">
                  <strong>{spot.name}</strong>
                  <p>{spot.district || spot.address || "Alexandria"}</p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      spot.name + " Alexandria Egypt"
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get directions ↗
                  </a>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      <p className="text-xs opacity-60">
        Showing {mappedSpots.length} mapped places. Places without verified
        coordinates are not displayed.
      </p>
    </section>
  );
}
