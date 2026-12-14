"use client";
import Link from "next/link";
import { useState } from "react";
import { useTal3aData, saveProfile, compress } from "./data";
import Wall from "./Wall";
import { Page, Loading, Photo, Stars, Title, Empty, TYPES, card, soft, field, btn, accent, formatDate } from "./ui";

function EditProfile({ profile, onClose }) {
  const [form, setForm] = useState(profile);
  const [error, setError] = useState("");
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const save = () => {
    try { saveProfile(form); onClose(); } catch { setError("Storage is full. Try a smaller photo."); }
  };
  return (
    <div className={`${soft} mt-5 grid gap-3 p-4 sm:grid-cols-2`}>
      <label className="text-sm font-bold">Name<input className={field} value={form.name ?? ""} onChange={(e) => set("name", e.target.value)} /></label>
      <label className="text-sm font-bold">Username<input className={field} value={form.username ?? ""} onChange={(e) => set("username", e.target.value.replace(/[@\s]/g, ""))} /></label>
      <label className="text-sm font-bold sm:col-span-2">Profile photo<input type="file" accept="image/*" className={field}
        onChange={async (e) => { const f = e.target.files[0]; if (f) try { set("avatar", await compress(f, 300)); } catch { setError("Couldn’t read that image."); } }} /></label>
      {error && <p role="alert">{error}</p>}
      <div className="flex gap-3"><button className={btn.purple} onClick={save}>Save profile</button><button className={btn.line} onClick={onClose}>Cancel</button></div>
    </div>
  );
}

function OutingCard({ trip, count }) {
  const route = trip.type === "sadrod";
  return (
    <li className={`${card} flex flex-col overflow-hidden ${route ? "border-sunny-gold sm:col-span-2 lg:col-span-4 lg:flex-row" : ""}`}>
      <Photo src={trip.image} alt={trip.title} className={route ? "h-52 w-full lg:h-auto lg:w-1/3" : "h-44 w-full"} />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
        <span className={`text-xs font-bold ${accent}`}>{TYPES[trip.type]}</span>
        <h3 className="text-lg">{trip.title}</h3>
        <p className="text-sm opacity-75">{formatDate(trip.date)}</p>
        <Stars value={trip.rating} />
        {route && (
          <ol className={`${soft} flex gap-4 overflow-x-auto p-3`}>
            {trip.places.map((p, i) => (
              <li key={i} className="min-w-28 flex-1 text-xs">
                <span className="mb-2 flex size-6 items-center justify-center rounded-full bg-sunny-gold font-bold text-dark-plum">{i + 1}</span>
                <b>{p.name}</b><br />{p.time}
              </li>
            ))}
          </ol>
        )}
        <p className="text-sm">
          {trip.spent != null && <>{trip.spent} EGP{trip.partialSpend && " recorded"} • </>}
          {trip.placeCount} {trip.placeCount === 1 ? "place" : "places"} • {count} {count === 1 ? "memory" : "memories"}
        </p>
        <div className={`mt-auto flex gap-2 pt-2 ${route ? "flex-wrap justify-end" : "flex-col"}`}>
          <Link href={`/profile/${trip.id}`} className={btn.purple}>View Details</Link>
          <Link href={`/profile/${trip.id}/memories`} className={btn.line}>View Memories</Link>
        </div>
      </div>
    </li>
  );
}

export default function ProfileView() {
  const data = useTal3aData();
  const [editing, setEditing] = useState(false);
  const [type, setType] = useState("");
  const [query, setQuery] = useState("");
  const [month, setMonth] = useState("");
  if (!data) return <Loading />;
  const { trips, memories, profile } = data;

  const visits = {};
  trips.forEach((t) => new Map(t.places.filter((p) => p.key).map((p) => [p.key, p.name])).forEach((placeName, key) => {
    visits[key] = { name: placeName, count: (visits[key]?.count ?? 0) + 1 };
  }));
  const favorite = Object.values(visits).sort((a, b) => b.count - a.count)[0];
  const ofType = (key) => trips.filter((t) => t.type === key).length;
  const stats = [
    ["Total Outings", trips.length, Object.entries(TYPES).map(([key, label]) => `${ofType(key)} ${label}`).join(" • ")],
    ["Places Visited", Object.keys(visits).length, "Different places"],
    ...(favorite ? [["Favorite Spot", favorite.name, `Visited ${favorite.count} ${favorite.count === 1 ? "time" : "times"}`]] : []),
  ];
  const months = [...new Set(trips.map((t) => t.date.slice(0, 7)).filter(Boolean))];
  const shown = trips.filter((t) =>
    (!type || t.type === type) && (!month || t.date.startsWith(month)) &&
    `${t.title} ${t.places.map((p) => p.name).join(" ")}`.toLowerCase().includes(query.toLowerCase()));
  const name = profile.name || "Tal3a Explorer";

  return (
    <Page>
      <section className={`${card} animate-hero-rise p-6`}>
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-5 sm:text-left">
          <Photo src={profile.avatar} alt={name} className="size-28 shrink-0 rounded-full border-4 border-sunny-gold" />
          <div className="w-full min-w-0 sm:flex-1">
            <h1 className="break-words text-3xl sm:text-4xl">{name}</h1>
            {profile.username && <span className="inline-block rounded-full bg-royal-purple px-3 text-sm font-bold text-white">@{profile.username}</span>}
            <p className={`mt-1 ${accent}`}>A new tal3a in Alexandria</p>
            <p className="text-sm opacity-75">Welcome back{profile.name ? `, ${profile.name.split(" ")[0]}` : ""}! Ready for your next outing?</p>
          </div>
          <button className={`${btn.line} w-full sm:w-auto`} onClick={() => setEditing(!editing)}>✎ Edit Profile</button>
        </div>
        {editing && <EditProfile profile={profile} onClose={() => setEditing(false)} />}
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map(([label, value, hint]) => (
            <div key={label} className={`${soft} p-4`}>
              <dt className="text-sm font-bold">{label}</dt>
              <dd className={`font-heading text-2xl font-extrabold ${accent}`}>{value}</dd>
              <dd className="text-xs opacity-75">{hint}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12">
        <Title en="My Tal3aty" />
        {!trips.length ? (
          <Empty icon="🏖️" title="Your Alexandria adventures start here!" text="Discover places, plan your next outing, and create new memories." href="/spots" action="Explore Places" />
        ) : (
          <>
            <div className={`${card} mt-5 flex flex-wrap items-center gap-2 p-3`}>
              {[["", "All Outings"], ...Object.entries(TYPES)].map(([key, label]) => (
                <button key={key} aria-pressed={type === key} onClick={() => setType(key)} className={type === key ? btn.gold : `${soft} cursor-pointer px-4 py-2 text-sm font-bold`}>{label}</button>
              ))}
              <input className={`${field} sm:ml-auto sm:w-56`} aria-label="Search outings" placeholder="Search outings or places…" value={query} onChange={(e) => setQuery(e.target.value)} />
              <select className={`${field} sm:w-40`} aria-label="Filter by month" value={month} onChange={(e) => setMonth(e.target.value)}>
                <option value="">All months</option>
                {months.map((m) => <option key={m} value={m}>{formatDate(`${m}-01`).replace(" 01,", "")}</option>)}
              </select>
            </div>
            {!shown.length && <p className="mt-6">No outings match these filters.</p>}
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {shown.map((t) => <OutingCard key={t.id} trip={t} count={memories.filter((m) => m.tripId === t.id).length} />)}
            </ul>
          </>
        )}
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Title en="Our Little Memories" />
          {trips.length > 0 && <Link href="/profile/add-memory" className={btn.gold}>＋ Add Memory</Link>}
        </div>
        <Wall memories={memories} trips={trips} empty={{ icon: "📌", title: "Our Little Memories is waiting for its first pin!", text: "Your photos from every outing will collect here.", ...(trips.length && { href: "/profile/add-memory", action: "Pin First Memory" }) }} />
      </section>
    </Page>
  );
}
