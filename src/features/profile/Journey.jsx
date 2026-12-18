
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

  const change = (set) => (v) => {
    set(v);
    setSaved(false);
  };

  const save = () => {
    updateStop(trip.id, stop.idx, {
      actualSpending: spent === "" ? undefined : Number(spent),
      did,
      done,
      myRating: rating || undefined,
    });
    setSaved(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-[24px] border border-royal-purple/10 bg-white p-4 shadow-card transition-shadow duration-300 hover:shadow-lg dark:border-cream/10 dark:bg-deep-purple sm:p-5"
    >
      {/* Place image and information */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full shrink-0 overflow-hidden rounded-[18px] sm:w-32">
          <Photo
            src={stop.image}
            alt={stop.name}
            className="h-48 w-full rounded-[18px] object-cover sm:h-28 sm:w-32"
          />
          {stop.done && (
            <span className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-sunny-gold text-dark-plum shadow-md">
              ✓
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {stop.category && (
              <span className={`rounded-full bg-royal-purple/10 px-3 py-1 text-xs font-bold ${accent} dark:bg-cream/10`}>
                {stop.category}
              </span>
            )}
            {stop.time && (
              <span className="rounded-full bg-sunny-gold/15 px-3 py-1 text-xs font-bold text-dark-plum dark:text-cream">
                {stop.time}
              </span>
            )}
          </div>

          <h3 className="text-xl font-extrabold text-dark-plum dark:text-cream sm:text-2xl">
            {stop.name}
          </h3>

          {stop.area && (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-dark-plum/65 dark:text-cream/65">
              <span>📍</span>
              {stop.area}
            </p>
          )}

          {stop.note && (
            <p className="mt-3 text-sm leading-6 text-dark-plum/70 dark:text-cream/70">
              {stop.note}
            </p>
          )}

          {stop.planned != null && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-sunny-gold/10 px-3 py-2 text-sm dark:bg-cream/10">
              <span>💰</span>
              <span>Planned cost:</span>
              <b>{stop.planned} EGP</b>
              <span className="text-xs opacity-60">(estimate)</span>
            </div>
          )}
        </div>
      </div>

      {/* Rating and editing area */}
      <div className={`${soft} mt-5 space-y-4 rounded-[18px] p-4 text-sm`}>
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Your rating for this stop"
        >
          <b className="mr-2">Your rating</b>

          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              disabled={!editable}
              aria-label={`${n} stars`}
              aria-pressed={rating >= n}
              onClick={() => change(setRating)(rating === n ? 0 : n)}
              className={`text-2xl leading-none transition-transform ${
                editable ? "cursor-pointer hover:scale-125" : ""
              } ${rating >= n ? "text-sunny-gold" : "opacity-30"}`}
            >
              ★
            </button>
          ))}
        </div>

        {editable ? (
          <>
            <label className="block font-bold">
              What did you do here?
              <textarea
                rows={2}
                maxLength={300}
                className={field}
                value={did}
                onChange={(e) => change(setDid)(e.target.value)}
              />
            </label>

            {!stop.transit && (
              <label className="block font-bold">
                Actual spending (EGP)
                <input
                  type="number"
                  min="0"
                  className={field}
                  value={spent}
                  placeholder="Not recorded"
                  onChange={(e) => change(setSpent)(e.target.value)}
                />
              </label>
            )}

            <label className="flex cursor-pointer items-center gap-2 font-bold">
              <input
                type="checkbox"
                checked={done}
                onChange={(e) => change(setDone)(e.target.checked)}
                className="size-4 accent-[#EBA52F]"
              />
              I was here
            </label>

            <button className={btn.purple} onClick={save}>
              {saved ? "Saved ✓" : "Save stop"}
            </button>
          </>
        ) : (
          <p className="text-sm opacity-75">
            Press “Go now” to start filling in this outing.
          </p>
        )}
      </div>

      {/* Memories */}
      {memories.length > 0 && (
        <div className="mt-5">
          <h4 className="mb-3 text-sm font-extrabold text-dark-plum dark:text-cream">
            Memories from this place
          </h4>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {memories.map((m) => (
              <div
                key={m.id}
                className="shrink-0 overflow-hidden rounded-[16px] border border-royal-purple/10 shadow-sm dark:border-cream/10"
              >
                <Photo
                  src={m.photo}
                  alt={m.caption || stop.name}
                  className="size-24 rounded-[16px] object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <Link
        href={`/profile/add-memory?trip=${trip.id}`}
        className={`mt-4 inline-flex items-center gap-2 text-sm font-bold transition-opacity hover:opacity-70 ${accent}`}
      >
        <span className="text-lg">＋</span>
        Add a memory
      </Link>
    </motion.div>
  );
}

// Tap the next circle to reveal the next stop.
export default function Journey({ trip, memories }) {
  const [shown, setShown] = useState(1);
  const stops = trip.places;
  const editable = trip.status !== "draft";

  if (!stops.length) {
    return <p className="mt-4">No places recorded for this outing yet.</p>;
  }

  return (
    <ol className="mt-6">
      {stops.slice(0, shown + 1).map((p, i) => {
        const pending = i === shown;

        return (
          <li key={i} className="relative pb-7 pl-12 last:pb-0 sm:pl-14">
            {i < Math.min(shown, stops.length - 1) && (
              <span
                aria-hidden
                className="absolute bottom-0 left-[17px] top-9 w-1 rounded-full bg-alex-blue/20"
              >
                <motion.span
                  className="absolute inset-0 origin-top rounded-full bg-sunny-gold"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: i < shown - 1 ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                />
              </span>
            )}

            {pending ? (
              <button
                type="button"
                onClick={() => setShown(shown + 1)}
                aria-label={`Show stop ${i + 1}: ${p.name}`}
                className="group flex cursor-pointer items-center gap-3 text-left"
              >
                <motion.span
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                  className="absolute left-0 top-0 flex size-9 items-center justify-center rounded-full border-2 border-dashed border-royal-purple bg-white font-bold text-royal-purple dark:border-sunny-gold dark:bg-deep-purple dark:text-sunny-gold"
                >
                  {i + 1}
                </motion.span>

                <span className={`pt-1.5 font-bold ${accent}`}>
                  Tap to see the next stop
                </span>
              </button>
            ) : (
              <>
                <span
                  aria-hidden
                  className="absolute left-0 top-0 flex size-9 items-center justify-center rounded-full bg-sunny-gold font-bold text-dark-plum shadow-sm"
                >
                  {p.done ? "✓" : i + 1}
                </span>

                <StopCard
                  trip={trip}
                  stop={p}
                  editable={editable}
                  memories={memories.filter(
                    (m) => m.place && m.place === p.name
                  )}
                />
              </>
            )}
          </li>
        );
      })}

      {shown < stops.length && (
        <li className="pl-12 pt-2 sm:pl-14">
          <button
            className={`${btn.line} text-xs`}
            onClick={() => setShown(stops.length)}
          >
            Show all stops
          </button>
        </li>
      )}
    </ol>
  );
}

// Overall outing rating
export function OverallRating({ trip }) {
  const value = trip.rating ?? 0;

  return (
    <span
      className="flex items-center gap-1"
      role="group"
      aria-label="Your overall rating"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} stars`}
          aria-pressed={value >= n}
          onClick={() =>
            updateTrip(trip.id, (t) => ({
              ...t,
              rating: value === n ? undefined : n,
            }))
          }
          className={`cursor-pointer text-2xl leading-none ${
            value >= n ? "text-sunny-gold" : "opacity-30"
          }`}
        >
          ★
        </button>
      ))}

      <b className="ml-1 text-base">
        {value ? `${value}/5` : "Rate it"}
      </b>
    </span>
  );
}

export function TripActions({ trip }) {
  if (trip.status === "draft") {
    return (
      <button
        className={btn.gold}
        onClick={() =>
          updateTrip(trip.id, (t) => ({ ...t, status: "active" }))
        }
      >
         Go now
      </button>
    );
  }

  if (trip.status === "active") {
    return (
      <button
        className={btn.gold}
        onClick={() =>
          updateTrip(trip.id, (t) => ({
            ...t,
            status: "done",
            date: t.date || new Date().toLocaleDateString("en-CA"),
          }))
        }
      >
        Finish outing
      </button>
    );
  }

  return null;
}
