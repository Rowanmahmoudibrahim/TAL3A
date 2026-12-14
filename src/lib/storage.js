const TRIPS_KEY = "tala_trips";

export function getTrips() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(TRIPS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function addTalaty(trip) {
  const current = getTrips();
  const updated = [{ id: Date.now(), ...trip }, ...current];
  localStorage.setItem(TRIPS_KEY, JSON.stringify(updated));
  return updated;
}
