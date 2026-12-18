"use client";
import { useSyncExternalStore } from "react";
import { getTrips } from "@/lib/storage";
import { spotsData } from "@/data/spotsData";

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

const num = (v) => (v == null || String(v).trim() === "" || !Number.isFinite(Number(v)) ? null : Number(v));
const text = (v) => (typeof v === "string" ? v.trim() : "");
const isoDate = (v) => {
  if (typeof v === "string") return v;
  const d = new Date(v ?? NaN);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
};

// Reads a trip in any reasonable shape without changing what is stored.
function normalize(t) {
  const raw = t.places ?? t.stops ?? t.spots ?? (t.spot ? [t.spot] : []);
  const places = (Array.isArray(raw) ? raw : []).map((p, idx) => [p, idx]).filter(([p]) => p).map(([p, idx]) => {
    const ref = typeof p === "object" ? p : { id: p };
    const refName = String(ref.name ?? "").trim().toLowerCase();
    // Match by id, or by name (Malak's saved stops only keep the name).
    const spot = spotsData.find((s) => String(s.id) === String(ref.spotId ?? ref.id)) ||
      (refName && spotsData.find((s) => String(s.name ?? "").trim().toLowerCase() === refName));
    const x = { ...spot, ...ref };
    const transit = /^(arrive|head home)$/i.test(text(x.category)); // Arrive / Head home are not places
    return {
      name: text(x.name) || text(x.title) || "Unnamed place",
      key: transit ? null : (text(x.name) || text(x.title)).toLowerCase() || null,
      idx, transit, category: text(x.category),
      myRating: Math.min(5, Math.max(1, num(x.myRating) ?? 0)) || null, // the user's own rating of this stop; never the outing rating did: text(x.did), done: !!x.done,
      planned: num(x.cost), // an estimate, never actual spending
      image: x.image ?? x.img,
      area: x.address ?? x.location ?? x.area,
      time: x.time,
      note: x.note ?? x.description,
      spent: num(x.actualSpending ?? x.actualCost ?? x.spent),
    };
  });
  const kind = String(t.type ?? t.mode ?? "").toLowerCase().replace(/[^a-z]/g, "");
  const type = /sad|daytrip/.test(kind) ? "sadrod" : kind.includes("group") ? "group"
    : /solo|single|individual/.test(kind) ? "solo" : null;
  // Planned budgets are never counted: only recorded spending.
  const stopSpend = places.filter((p) => p.spent != null);
  const spent = num(t.actualSpending ?? t.actualCost ?? t.spent) ??
    (stopSpend.length ? stopSpend.reduce((s, p) => s + p.spent, 0) : null);
  const people = t.participants ?? t.friends ?? t.members;
  const status = ["draft", "active", "done"].includes(t.status) ? t.status : "done";
  return {
    id: String(t.id),
    placeCount: new Set(places.map((p) => p.key).filter(Boolean)).size,
    partialSpend: num(t.actualSpending ?? t.actualCost ?? t.spent) == null && stopSpend.length < places.length,
    title: text(t.title) || text(t.name) || ({ sadrod: "Sad Rad day", group: "Group tal3a" }[type] ?? "Solo tal3a"),
    status, budget: num(t.budget), planned: num(t.total),
    type, places, spent,
    date: isoDate(t.date ?? (status !== "draft" && t.id > 1e12 ? t.id : null)),
    rating: num(t.rating ?? t.overallRating),
    image: t.image ?? places.find((p) => p.image)?.image,
    people: (Array.isArray(people) ? people : []).map((p) => text(typeof p === "string" ? p : p?.name)).filter(Boolean),
  };
}

const snapshot = () =>
  JSON.stringify([getTrips(), read("tala_memories", []), read("tala_profile", {})]);

// Returns null until the browser data is available.
export function useTal3aData() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  if (!raw) return null;
  const [trips, memories, profile] = JSON.parse(raw);
  return { trips: (Array.isArray(trips) ? trips : []).filter(Boolean).map(normalize),
    memories: (Array.isArray(memories) ? memories : []).filter(Boolean), profile };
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

// Edits the saved trip in place (same "tala_trips" key that storage.js uses).
export function updateTrip(id, fn) {
  write("tala_trips", read("tala_trips", []).map((t) => (t && String(t.id) === String(id) ? fn(t) : t)));
}
export const updateStop = (id, idx, patch) => updateTrip(id, (t) => {
  const key = ["places", "stops", "spots"].find((k) => Array.isArray(t[k]));
  if (!key) return t;
  return { ...t, [key]: t[key].map((p, i) => (i === idx && p && typeof p === "object" ? { ...p, ...patch } : p)) };
});

export const deleteTrip = (id) =>
  write("tala_trips", read("tala_trips", []).filter((t) => !(t && String(t.id) === String(id))));

// Wipes everything Profile keeps on this device (trips, memories, profile details).
export function clearAllData() {
  ["tala_trips", "tala_memories", "tala_profile"].forEach((k) => localStorage.removeItem(k));
  listeners.forEach((fn) => fn());
}
