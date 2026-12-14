"use client";
import { useSyncExternalStore } from "react";
import { getTrips } from "@/lib/storage";
import { spotsData } from "@/data/spots";

const listeners = new Set();
const subscribe = (fn) => {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => { listeners.delete(fn); window.removeEventListener("storage", fn); };
};
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
// Throws if the browser storage is full, so callers can show a message.
const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
  listeners.forEach((fn) => fn());
};

const num = (v) => (v === "" || v == null || Number.isNaN(Number(v)) ? null : Number(v));

// Reads a trip in any reasonable shape without changing what is stored.
function normalize(t) {
  const raw = t.places ?? t.stops ?? t.spots ?? (t.spot ? [t.spot] : []);
  const places = (Array.isArray(raw) ? raw : []).map((p) => {
    const ref = typeof p === "object" ? p : { id: p };
    const spot = spotsData.find((s) => String(s.id) === String(ref.spotId ?? ref.id));
    const x = { ...spot, ...ref };
    return {
      name: x.name ?? x.title ?? "Unnamed place",
      image: x.image ?? x.img,
      area: x.address ?? x.location ?? x.area,
      time: x.time,
      note: x.note ?? x.description,
      spent: num(x.actualSpending ?? x.actualCost ?? x.spent),
    };
  });
  const kind = String(t.type ?? t.mode ?? "").toLowerCase().replace(/[^a-z]/g, "");
  const type = kind.includes("sad") ? "sadrod" : kind.includes("group") ? "group" : "solo";
  // Planned budgets are never counted: only recorded spending.
  const stopSpend = places.filter((p) => p.spent != null);
  const spent = num(t.actualSpending ?? t.actualCost ?? t.spent) ??
    (stopSpend.length ? stopSpend.reduce((s, p) => s + p.spent, 0) : null);
  return {
    id: String(t.id),
    title: t.title ?? t.name ?? places[0]?.name ?? "My outing",
    type, places, spent,
    date: t.date ?? (t.id > 1e12 ? new Date(t.id).toISOString().slice(0, 10) : ""),
    rating: num(t.rating ?? t.overallRating),
    image: t.image ?? places.find((p) => p.image)?.image,
    people: (t.participants ?? t.friends ?? []).map((p) => (typeof p === "string" ? p : p.name)).filter(Boolean),
  };
}

const snapshot = () =>
  JSON.stringify([getTrips(), read("tala_memories", []), read("tala_profile", {})]);

// Returns null until the browser data is available.
export function useTal3aData() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  if (!raw) return null;
  const [trips, memories, profile] = JSON.parse(raw);
  return { trips: (Array.isArray(trips) ? trips : []).map(normalize), memories, profile };
}

export function saveMemory(memory) {
  const all = read("tala_memories", []);
  write("tala_memories", memory.id
    ? all.map((m) => (m.id === memory.id ? memory : m))
    : [{ ...memory, id: crypto.randomUUID() }, ...all]);
}
export const deleteMemory = (id) =>
  write("tala_memories", read("tala_memories", []).filter((m) => m.id !== id));
export const saveProfile = (profile) => write("tala_profile", profile);

// Shrinks a photo so it fits in browser storage.
export async function compress(file, max = 900) {
  const img = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = img.width * k; c.height = img.height * k;
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.75);
}
