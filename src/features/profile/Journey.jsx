"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { updateStop, updateTrip } from "./data";
import { Photo, soft, field, btn, accent } from "./ui";

function StopCard({ trip, stop, memories, editable }) {
  const [spent, setSpent] = useState(stop.spent ?? "");
  const [did, setDid] = useState(stop.did);
  const [done, setDone] = useState(stop.done);
  const [rating, setRating] = useState(stop.myRating ?? 0);
  const [saved, setSaved] = useState(false);
  const change = (set) => (v) => { set(v); setSaved(false); };
  const save = () => {
    updateStop(trip.id, stop.idx, { actualSpending: spent === "" ? undefined : Number(spent), did, done, myRating: rating || undefined });
    setSaved(true);
  };
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      className="rounded-card border border-royal-purple/10 bg-white p-4 shadow-card dark:border-cream/10 dark:bg-deep-purple">
      <div className="flex items-center gap-3">
        <Photo src={stop.image} alt={stop.name} className="size-16 shrink-0 rounded-button" />
        <div className="min-w-0 flex-1">
          <small className={`block font-bold ${accent}`}>{[stop.category, stop.time].filter(Boolean).join(" • ")}</small>
          <b className="block text-lg">{stop.name}</b>
          {stop.area && <small className="block opacity-75">📍 {stop.area}</small>}
        </div>
      </div>
      {stop.note && <p className="mt-3 text-sm opacity-75">{stop.note}</p>}
      {stop.planned != null && <p className="mt-2 text-sm">Planned cost: <b>{stop.planned} EGP</b> <span className="opacity-70">(estimate)</span></p>}

      <div className={`${soft} mt-3 space-y-3 p-3 text-sm`}>
        <div className="flex items-center gap-1" role="group" aria-label="Your rating for this stop">
          <b className="mr-2">Your rating</b>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" disabled={!editable} aria-label={`${n} stars`} aria-pressed={rating >= n}
              onClick={() => change(setRating)(rating === n ? 0 : n)}
              className={`text-2xl leading-none ${editable ? "cursor-pointer" : ""} ${rating >= n ? "text-sunny-gold" : "opacity-30"}`}>★</button>
          ))}
        </div>
        {editable ? (
          <>
            <label className="block font-bold">What did you do here?
              <textarea rows={2} maxLength={300} className={field} value={did} onChange={(e) => change(setDid)(e.target.value)} />
            </label>
            {!stop.transit && (
              <label className="block font-bold">Actual spending (EGP)
                <input type="number" min="0" className={field} value={spent} placeholder="Not recorded" onChange={(e) => change(setSpent)(e.target.value)} />
              </label>
            )}
            <label className="flex items-center gap-2 font-bold"><input type="checkbox" checked={done} onChange={(e) => change(setDone)(e.target.checked)} /> I was here</label>
            <button className={btn.purple} onClick={save}>{saved ? "Saved ✓" : "Save stop"}</button>
          </>
        ) : <p className="opacity-75">Press “Go now” to start filling in this outing.</p>}
      </div>
      {memories.length > 0 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {memories.map((m) => <Photo key={m.id} src={m.photo} alt={m.caption || stop.name} className="size-20 shrink-0 rounded-button" />)}
        </div>
      )}
      <Link href={`/profile/add-memory?trip=${trip.id}`} className={`mt-3 inline-block text-sm font-bold ${accent}`}>＋ Add a memory</Link>
    </motion.div>
  );
}

// Tap the next circle to reveal the next stop. Earlier stops stay, and the line fills up to the latest one.
export default function Journey({ trip, memories }) {
  const [shown, setShown] = useState(1);
  const stops = trip.places;
  const editable = trip.status !== "draft";
  if (!stops.length) return <p className="mt-4">No places recorded for this outing yet.</p>;
  return (
    <ol className="mt-6">
      {stops.slice(0, shown + 1).map((p, i) => {
        const pending = i === shown; // the next circle, not opened yet
        return (
          <li key={i} className="relative pb-6 pl-14 last:pb-0">
            {i < Math.min(shown, stops.length - 1) && (
              <span aria-hidden className="absolute bottom-0 left-[17px] top-9 w-1 rounded bg-alex-blue/25">
                <motion.span className="absolute inset-0 origin-top rounded bg-sunny-gold" initial={{ scaleY: 0 }} animate={{ scaleY: i < shown - 1 ? 1 : 0 }} transition={{ duration: 0.5 }} />
              </span>
            )}
            {pending ? (
              <button type="button" onClick={() => setShown(shown + 1)} aria-label={`Show stop ${i + 1}: ${p.name}`}
                className="group flex cursor-pointer items-center gap-3 text-left">
                <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}
                  className="absolute left-0 top-0 flex size-9 items-center justify-center rounded-full border-2 border-dashed border-royal-purple font-bold text-royal-purple dark:border-sunny-gold dark:text-sunny-gold">{i + 1}</motion.span>
                <span className={`pt-1.5 font-bold ${accent}`}>Tap to see the next stop</span>
              </button>
            ) : (
              <>
                <span aria-hidden className="absolute left-0 top-0 flex size-9 items-center justify-center rounded-full bg-sunny-gold font-bold text-dark-plum">{p.done ? "✓" : i + 1}</span>
                <StopCard trip={trip} stop={p} editable={editable} memories={memories.filter((m) => m.place && m.place === p.name)} />
              </>
            )}
          </li>
        );
      })}
      {shown < stops.length && (
        <li className="pl-14 pt-2"><button className={`${btn.line} text-xs`} onClick={() => setShown(stops.length)}>Show all stops</button></li>
      )}
    </ol>
  );
}

// The user rates the whole outing here (separate from the per-stop ratings).
export function OverallRating({ trip }) {
  const value = trip.rating ?? 0;
  return (
    <span className="flex items-center gap-1" role="group" aria-label="Your overall rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" aria-label={`${n} stars`} aria-pressed={value >= n}
          onClick={() => updateTrip(trip.id, (t) => ({ ...t, rating: value === n ? undefined : n }))}
          className={`cursor-pointer text-2xl leading-none ${value >= n ? "text-sunny-gold" : "opacity-30"}`}>★</button>
      ))}
      <b className="ml-1 text-base">{value ? `${value}/5` : "Rate it"}</b>
    </span>
  );
}

export function TripActions({ trip }) {
  if (trip.status === "draft")
    return <button className={btn.gold} onClick={() => updateTrip(trip.id, (t) => ({ ...t, status: "active" }))}>▶ Go now</button>;
  if (trip.status === "active")
    return <button className={btn.gold} onClick={() => updateTrip(trip.id, (t) => ({ ...t, status: "done", date: t.date || new Date().toLocaleDateString("en-CA") }))}>Finish outing</button>;
  return null;
}
