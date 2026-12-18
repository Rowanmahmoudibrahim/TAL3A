
"use client";

import { Link } from "@/i18n/navigation";
import { useState } from "react";
import { deleteMemory, saveMemory } from "./data";
import {
  Photo,
  Empty,
  TYPES,
  accent,
  field,
  formatDate,
} from "./ui";

export default function Wall({ memories, trips, empty }) {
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
          aria-label="Search memories"
          placeholder="Search by place, caption, or friend..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
        />

        {!single && (
          <select
            className={`${field} w-full min-w-0 sm:w-60`}
            aria-label="Filter by outing"
            value={outing}
            onChange={(e) => handleOuting(e.target.value)}
          >
            <option value="">All outings</option>
            {trips.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        )}
      </div>

      {!shown.length && (
        <p className="mt-6 text-center">
          No memories match your search.
        </p>
      )}

      <ul className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
        {visibleMemories.map((m, i) => {
          const trip = trips.find((t) => t.id === m.tripId);

          return (
            <li
              key={m.id}
              className={`relative mx-auto w-full min-w-0 max-w-[380px] rounded-xl border border-royal-purple/10 bg-white p-3 shadow-card transition-all duration-300 hover:rotate-0 hover:shadow-xl dark:bg-deep-purple lg:${
                i % 2 ? "rotate-2" : "-rotate-2"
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
                alt={m.caption || m.place || "Outing memory"}
                className="aspect-square w-full rounded-xl border border-royal-purple/10 object-cover"
              />

              <div className="mt-3 flex min-w-0 items-start justify-between gap-2">
                <h3 className="min-w-0 break-words font-bold">
                  {m.place || trip?.title || "Memory"}
                </h3>

                {trip && (
                  <span className={`shrink-0 text-xs font-bold ${accent}`}>
                    {TYPES[trip.type]}
                  </span>
                )}
              </div>

              {m.caption && (
                <p className="mt-1 break-words text-sm">
                  “{m.caption}”
                </p>
              )}

              <p className={`mt-2 break-words text-xs font-bold ${accent}`}>
                {trip && (
                  <Link href={`/profile/${trip.id}`}>
                    {trip.title} •{" "}
                  </Link>
                )}
                {formatDate(m.date)}
              </p>

              <div className="mt-3 flex min-w-0 flex-wrap items-center gap-3 border-t border-royal-purple/10 pt-2 text-xs">
                <span className="mr-auto min-w-0 break-words font-bold">
                  {m.by && `By ${m.by}`}
                </span>

                <button
                  type="button"
                  className="shrink-0 cursor-pointer text-lg"
                  aria-label="Favorite"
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
                  className="shrink-0"
                  href={`/profile/add-memory?edit=${m.id}`}
                >
                  Edit
                </Link>

                <button
                  type="button"
                  className="shrink-0 cursor-pointer"
                  onClick={() =>
                    window.confirm("Delete this memory?") &&
                    deleteMemory(m.id)
                  }
                >
                  Delete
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
            aria-label="Show more memories"
          >
            Show More
          </button>
        </div>
      )}
    </>
  );
}
