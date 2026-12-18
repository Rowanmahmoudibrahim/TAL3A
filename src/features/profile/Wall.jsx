"use client";

import { Link } from "@/i18n/navigation";
import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { deleteMemory, saveMemory } from "./data";
import {
  Photo,
  Empty,
  useTypes,
  accent,
  field,
  formatDate,
} from "./ui";

// يمين، شمال، شمال، يمين...
const TILTS = [
  "lg:rotate-2 lg:hover:rotate-0",
  "lg:-rotate-2 lg:hover:rotate-0",
  "lg:-rotate-1 lg:hover:rotate-0",
  "lg:rotate-3 lg:hover:rotate-0",
  "lg:-rotate-1 lg:hover:rotate-0",
  "lg:rotate-1 lg:hover:rotate-0",
];

export default function Wall({ memories, trips, empty }) {
  const t = useTranslations("Wall");
  const TYPES = useTypes();
  const locale = useLocale();

  const [query, setQuery] = useState("");
  const [outing, setOuting] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);

  const single = new Set(memories.map((m) => m.tripId)).size < 2;

  const shown = memories.filter(
    (m) =>
      (!outing || m.tripId === outing) &&
      `${m.caption} ${m.place} ${m.by}`
        .toLowerCase()
        .includes(query.toLowerCase())
  );

  const visibleMemories = shown.slice(0, visibleCount);

  const handleSearch = (value) => {
    setQuery(value);
    setVisibleCount(8);
  };

  const handleOuting = (value) => {
    setOuting(value);
    setVisibleCount(8);
  };

  const handleShowMore = () => {
    setVisibleCount((current) =>
      Math.min(current + 8, shown.length)
    );
  };

  if (!memories.length) return <Empty {...empty} />;

  return (
    <>
      <div className="mt-5 flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
        <input
          className={`${field} w-full min-w-0 flex-1`}
          aria-label={t("searchLabel")}
          placeholder={t("searchPlaceholder")}
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
        />

        {!single && (
          <select
            className={`${field} w-full min-w-0 sm:w-60`}
            aria-label={t("filterByOuting")}
            value={outing}
            onChange={(e) => handleOuting(e.target.value)}
          >
            <option value="">{t("allOutings")}</option>
            {trips.map((trip) => (
              <option key={trip.id} value={trip.id}>
                {trip.title}
              </option>
            ))}
          </select>
        )}
      </div>

      {!shown.length && (
        <p className="mt-6 text-center">{t("noMatch")}</p>
      )}

      <ul className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
        {visibleMemories.map((m, i) => {
          const trip = trips.find((tr) => tr.id === m.tripId);

          return (
            <li
              key={m.id}
              className={`relative mx-auto w-full min-w-0 max-w-[380px] rounded-xl border border-royal-purple/10 bg-white p-3 shadow-card transition-all duration-300 hover:shadow-xl dark:bg-deep-purple ${
                TILTS[i % TILTS.length]
              }`}
            >
              <span
                aria-hidden
                className={`absolute -top-2 left-1/2 z-10 size-5 -translate-x-1/2 rounded-full border-4 border-dark-plum ${
                  [
                    "bg-sunny-gold",
                    "bg-royal-purple",
                    "bg-alex-blue",
                  ][i % 3]
                }`}
              />

              <Photo
                src={m.photo}
                alt={m.caption || m.place || t("defaultAlt")}
                className="aspect-square w-full rounded-xl border border-royal-purple/10 object-cover"
              />

              <div className="mt-3 flex min-w-0 items-start justify-between gap-2">
                <h3 className="min-w-0 break-words font-bold">
                  {m.place || trip?.title || t("defaultTitle")}
                </h3>

                {trip && (
                  <span
                    className={`shrink-0 text-xs font-bold leading-relaxed ${accent}`}
                  >
                    {TYPES[trip.type]}
                  </span>
                )}
              </div>

              {m.caption && (
                <p className="mt-1 break-words text-sm">
                  “{m.caption}”
                </p>
              )}

              <p
                className={`mt-2 break-words text-xs font-bold leading-relaxed ${accent}`}
              >
                {trip && (
                  <Link href={`/profile/${trip.id}`}>
                    {trip.title} •{" "}
                  </Link>
                )}
                {formatDate(m.date, locale)}
              </p>

              <div className="mt-3 flex min-w-0 flex-wrap items-center gap-2 border-t border-royal-purple/10 pt-3 text-xs">
                <span className="me-auto min-w-0 break-words font-bold">
                  {m.by && t("by", { name: m.by })}
                </span>

                <button
                  type="button"
                  className="shrink-0 cursor-pointer text-lg"
                  aria-label={t("favorite")}
                  aria-pressed={!!m.favorite}
                  onClick={() =>
                    saveMemory({
                      ...m,
                      favorite: !m.favorite,
                    })
                  }
                >
                  {m.favorite ? "♥" : "♡"}
                </button>

                <Link
                  className="shrink-0 rounded-lg border border-royal-purple/30 px-3 py-1 font-bold text-royal-purple transition hover:-translate-y-0.5 hover:bg-royal-purple hover:text-white dark:border-cream/40 dark:text-cream"
                  href={`/profile/add-memory?edit=${m.id}`}
                >
                  {t("edit")}
                </Link>

                <button
                  type="button"
                  className="shrink-0 cursor-pointer rounded-lg border border-red-500/40 px-3 py-1 font-bold text-red-600 transition hover:-translate-y-0.5 hover:bg-red-500 hover:text-white"
                  onClick={() =>
                    window.confirm(t("deleteConfirm")) &&
                    deleteMemory(m.id)
                  }
                >
                  {t("delete")}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {shown.length > visibleCount && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleShowMore}
            className="w-full max-w-xs rounded-xl bg-royal-purple px-6 py-3 text-center font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            aria-label={t("showMoreAria")}
          >
            {t("showMore")}
          </button>
        </div>
      )}
    </>
  );
}