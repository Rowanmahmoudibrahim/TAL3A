
"use client";

import dynamic from "next/dynamic";

const MapContent = dynamic(
  () => import("./SpotsMapInner"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[450px] items-center justify-center rounded-3xl bg-royal-purple/10">
        Loading Alexandria map...
      </div>
    )
  }
);

export default function SpotsMap({ spots = [] }) {
  return <MapContent spots={spots} />;
}
