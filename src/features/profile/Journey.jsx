"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import { updateStop, updateTrip } from "./data";
import { Photo, soft, field, btn, accent, digits } from "./ui";

function StopCard({ trip, stop, memories, editable }) {
  const t = useTranslations("Journey");
  const locale = useLocale();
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
            <span className="absolute end-2 top-2 flex size-8 items-center justify-center rounded-full bg-sunny-gold text-dark-plum shadow-md">
              ✓
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {stop.category && (
              <span
                className={`rounded-full bg-royal-purple/10 px-3 py-1 text-xs font-bold leading-relaxed ${accent} dark:bg-cream/10`}
              >
                {stop.category}
              </span>
            )}
            {stop.time && (
              <span className="rounded-full bg-sunny-gold/15 px-3 py-1 text-xs font-bold leading-relaxed text-dark-plum dark:text-cream">
                {digits(stop.time, locale)}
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
              <span>{t("plannedCost")}</span>
              <b>
                {digits(stop.planned, locale)} {t("egp")}
              </b>
              <span className="text-xs opacity-60">{t("estimate")}</span>
            </div>
          )}
        </div>
      </div>

      {/* Rating and editing area */}
      <div className={`${soft} mt-5 space-y-4 rounded-[18px] p-4 text-sm`}>
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label={t("ratingGroup")}
        >
          <b className="me-2">{t("yourRating")}</b>

          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              disabled={!editable}
              aria-label={t("stars", { n: digits(n, locale) })}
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
            <label className="block font-bold leading-relaxed">
              {t("whatDid")}
              <textarea
                rows={2}
                maxLength={300}
                className={field}
                value={did}
                onChange={(e) => change(setDid)(e.target.value)}
              />
            </label>

            {!stop.transit && (
              <label className="block font-bold leading-relaxed">
                {t("actualSpending")}
                <input
                  type="number"
                  min="0"
                  className={field}
                  value={spent}
                  placeholder={t("notRecorded")}
                  onChange={(e) => change(setSpent)(e.target.value)}
                />
              </label>
            )}

            <label className="flex cursor-pointer items-center gap-2 font-bold leading-relaxed">
              <input
                type="checkbox"
                checked={done}
                onChange={(e) => change(setDone)(e.target.checked)}
                className="size-4 accent-[#EBA52F]"
              />
              {t("wasHere")}
            </label>

            <button className={btn.purple} onClick={save}>
              {saved ? t("saved") : t("saveStop")}
            </button>
          </>
        ) : (
          <p className="text-sm leading-relaxed opacity-75">
            {t("goNowHint")}
          </p>
        )}
      </div>

      {/* Memories */}
      {memories.length > 0 && (
        <div className="mt-5">
          <h4 className="mb-3 text-sm font-extrabold leading-relaxed text-dark-plum dark:text-cream">
            {t("memoriesFrom")}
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
        {t("addMemory")}
      </Link>
    </motion.div>
  );
}

// Tap the next circle to reveal the next stop.
export default function Journey({ trip, memories }) {
  const t = useTranslations("Journey");
  const locale = useLocale();
  const [shown, setShown] = useState(1);
  const stops = trip.places;
  const editable = trip.status !== "draft";

  if (!stops.length) {
    return <p className="mt-4">{t("noPlaces")}</p>;
  }

  return (
    <ol className="mt-6">
      {stops.slice(0, shown + 1).map((p, i) => {
        const pending = i === shown;

        return (
          <li key={i} className="relative pb-7 ps-12 last:pb-0 sm:ps-14">
            {i < Math.min(shown, stops.length - 1) && (
              <span
                aria-hidden
                className="absolute bottom-0 start-[17px] top-9 w-1 rounded-full bg-alex-blue/20"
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
                aria-label={t("showStop", {
                  number: digits(i + 1, locale),
                  name: p.name,
                })}
                className="group flex cursor-pointer items-center gap-3 text-start"
              >
                <motion.span
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                  className="absolute start-0 top-0 flex size-9 items-center justify-center rounded-full border-2 border-dashed border-royal-purple bg-white font-bold text-royal-purple dark:border-sunny-gold dark:bg-deep-purple dark:text-sunny-gold"
                >
                  {digits(i + 1, locale)}
                </motion.span>

                <span
                  className={`pt-1.5 font-bold leading-relaxed ${accent}`}
                >
                  {t("tapNext")}
                </span>
              </button>
            ) : (
              <>
                <span
                  aria-hidden
                  className="absolute start-0 top-0 flex size-9 items-center justify-center rounded-full bg-sunny-gold font-bold text-dark-plum shadow-sm"
                >
                  {p.done ? "✓" : digits(i + 1, locale)}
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
        <li className="ps-12 pt-2 sm:ps-14">
          <button
            className={`${btn.line} text-xs`}
            onClick={() => setShown(stops.length)}
          >
            {t("showAll")}
          </button>
        </li>
      )}
    </ol>
  );
}

// Overall outing rating
export function OverallRating({ trip }) {
  const t = useTranslations("Journey");
  const locale = useLocale();
  const value = trip.rating ?? 0;

  return (
    <span
      className="flex items-center gap-1"
      role="group"
      aria-label={t("overallGroup")}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={t("stars", { n: digits(n, locale) })}
          aria-pressed={value >= n}
          onClick={() =>
            updateTrip(trip.id, (tr) => ({
              ...tr,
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

      <b className="ms-1 text-base leading-relaxed">
        {value
          ? `${digits(value, locale)}/${digits(5, locale)}`
          : t("rateIt")}
      </b>
    </span>
  );
}

export function TripActions({ trip }) {
  const t = useTranslations("Journey");

  if (trip.status === "draft") {
    return (
      <button
        className={btn.gold}
        onClick={() =>
          updateTrip(trip.id, (tr) => ({ ...tr, status: "active" }))
        }
      >
        {t("goNow")}
      </button>
    );
  }

  if (trip.status === "active") {
    return (
      <button
        className={btn.gold}
        onClick={() =>
          updateTrip(trip.id, (tr) => ({
            ...tr,
            status: "done",
            date: tr.date || new Date().toLocaleDateString("en-CA"),
          }))
        }
      >
        {t("finish")}
      </button>
    );
  }

  return null;
}