"use client";
import { Link } from "@/i18n/navigation";
import { useState } from "react";
import { deleteMemory, saveMemory } from "./data";
import { Photo, Empty, TYPES, accent, field, formatDate } from "./ui";

export default function Wall({ memories, trips, empty }) {
  const [query, setQuery] = useState("");
  const [outing, setOuting] = useState("");
  const single = new Set(memories.map((m) => m.tripId)).size < 2;
  const shown = memories.filter((m) =>
    (!outing || m.tripId === outing) &&
    `${m.caption} ${m.place} ${m.by}`.toLowerCase().includes(query.toLowerCase()));

  if (!memories.length) return <Empty {...empty} />;
  return (
    <>
      <div className="mt-5 flex flex-wrap gap-3">
        <input className={`${field} flex-1`} aria-label="Search memories" placeholder="Search by place, caption, or friend…" value={query} onChange={(e) => setQuery(e.target.value)} />
        {!single && (
          <select className={`${field} sm:w-60`} aria-label="Filter by outing" value={outing} onChange={(e) => setOuting(e.target.value)}>
            <option value="">All outings</option>
            {trips.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        )}
      </div>
      {!shown.length && <p className="mt-6">No memories match your search.</p>}
      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((m, i) => {
          const trip = trips.find((t) => t.id === m.tripId);
          return (
            <li key={m.id} className={`relative border border-royal-purple/10 bg-white p-3 shadow-card transition hover:rotate-0 dark:bg-deep-purple ${i % 2 ? "rotate-2" : "-rotate-2"}`}>
              <span aria-hidden className={`absolute -top-2 left-1/2 size-5 rounded-full border-4 border-dark-plum ${["bg-sunny-gold", "bg-royal-purple", "bg-alex-blue"][i % 3]}`} />
              <Photo src={m.photo} alt={m.caption || m.place || "Outing memory"} className="aspect-square w-full" />
              <div className="mt-3 flex items-start justify-between gap-2">
                <h3>{m.place || trip?.title || "Memory"}</h3>
                {trip && <span className={`text-xs font-bold ${accent}`}>{TYPES[trip.type]}</span>}
              </div>
              {m.caption && <p className="mt-1 break-words text-sm">“{m.caption}”</p>}
              <p className={`mt-2 text-xs font-bold ${accent}`}>
                {trip && <Link href={`/profile/${trip.id}`}>{trip.title} • </Link>}{formatDate(m.date)}
              </p>
              <div className="mt-3 flex items-center gap-3 border-t border-royal-purple/10 pt-2 text-xs">
                <span className="mr-auto font-bold">{m.by && `By ${m.by}`}</span>
                <button className="cursor-pointer text-lg" aria-label="Favorite" aria-pressed={!!m.favorite} onClick={() => saveMemory({ ...m, favorite: !m.favorite })}>{m.favorite ? "♥" : "♡"}</button>
                <Link href={`/profile/add-memory?edit=${m.id}`}>Edit</Link>
                <button className="cursor-pointer" onClick={() => window.confirm("Delete this memory?") && deleteMemory(m.id)}>Delete</button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
