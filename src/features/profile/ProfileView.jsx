"use client";
import { Link } from "@/i18n/navigation";
import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useAuth } from "@/context/AuthContext";
import { useTal3aData, saveProfile, compress, clearAllData } from "./data";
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

function RouteStrip({ places }) {
  const stops = places.filter((p) => !p.transit); // Arrive / Head home are not visited places
  if (!stops.length) return null;
  return (
    <div className={`${soft} overflow-x-auto p-3`}>
      <p className={`text-[10px] font-bold tracking-wide ${accent}`}>OUTING ROUTE • ORDER OF VISIT</p>
      <ol className="mt-3 flex">
        {stops.map((p, i) => (
          <li key={i} className="relative min-w-24 flex-1 text-center">
            <span aria-hidden className={`absolute top-3 h-0.5 bg-royal-purple/25 ${i === 0 ? "left-1/2" : "left-0"} ${i === stops.length - 1 ? "right-1/2" : "right-0"}`} />
            <span className={`relative mx-auto flex size-6 items-center justify-center rounded-full border-2 text-xs font-bold ${i % 2 ? "border-royal-purple bg-sunny-gold text-dark-plum" : "border-sunny-gold bg-royal-purple text-white"}`}>{i + 1}</span>
            <div className="mx-1 mt-2 rounded border border-royal-purple/10 bg-white p-1.5 text-[11px] dark:bg-deep-purple">
              <small className={`block font-bold ${accent}`}>Stop {i + 1}{p.time && ` • ${p.time}`}</small>
              <b className="block truncate" title={p.name}>{p.name}</b>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function OutingCard({ trip, count }) {
  const route = trip.type === "sadrod";
  return (
    <li className={`${card} flex min-w-0 flex-col overflow-hidden ${route ? "border-sunny-gold sm:col-span-2 lg:flex-row" : ""}`}>
      <Photo src={trip.image} alt={trip.title} className={route ? "h-52 w-full lg:h-auto lg:w-1/3" : "h-40 w-full"} />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
        <span className={`text-xs font-bold ${accent}`}>{TYPES[trip.type] ?? "Outing"}
          {trip.status !== "done" && <span className="ml-2 rounded-full bg-sunny-gold px-2 py-0.5 text-dark-plum">{trip.status === "draft" ? "Draft" : "Live now"}</span>}</span>
        <h3 className="text-lg">{trip.title}</h3>
        <p className="text-sm opacity-75">{formatDate(trip.date)}</p>
        <Stars value={trip.rating} />
        <RouteStrip places={trip.places} />
        <p className="text-sm">
          {trip.spent != null && trip.status !== "draft" && <>{trip.spent} EGP{trip.partialSpend && " recorded"} • </>}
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
  const router = useRouter();
  const { logout } = useAuth();
  const [editing, setEditing] = useState(false);
  const [type, setType] = useState("");
  const [month, setMonth] = useState("");
  if (!data) return <Loading />;
  const { memories, profile } = data;
  const trips = data.trips.filter((t) => t.status !== "draft"); // drafts live on the Drafts page
  const draftCount = data.trips.length - trips.length;

  const counted = trips.filter((t) => t.status !== "draft"); // drafts are plans, not outings
  const visits = {};
  counted.forEach((t) => new Map(t.places.filter((p) => p.key).map((p) => [p.key, p.name])).forEach((placeName, key) => {
    visits[key] = { name: placeName, count: (visits[key]?.count ?? 0) + 1 };
  }));
  const favorite = Object.values(visits).sort((a, b) => b.count - a.count)[0];
  const ofType = (key) => counted.filter((t) => t.type === key).length;
  const stats = [
    ["Total Outings", counted.length, Object.entries(TYPES).map(([key, label]) => `${ofType(key)} ${label}`).join(" • ")],
    ["Places Visited", Object.keys(visits).length, "Different places"],
    ...(favorite ? [["Favorite Spot", favorite.name, `Visited ${favorite.count} ${favorite.count === 1 ? "time" : "times"}`]] : []),
  ];
  const months = [...new Set(trips.map((t) => t.date.slice(0, 7)).filter(Boolean))];
  const shown = trips.filter((t) =>
    (!type || t.type === type) && (!month || t.date.startsWith(month)));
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
          <div className="flex w-full flex-col gap-2 sm:w-auto">
            <button className={btn.line} onClick={() => setEditing(!editing)}>✎ Edit Profile</button>
            <Link href="/profile/drafts" className={btn.line}>📝 Drafts{draftCount > 0 && ` (${draftCount})`}</Link>
            <button className={btn.line} onClick={() => {
              if (!window.confirm("Log out? This also deletes the outings, memories and profile details saved on this device.")) return;
              clearAllData(); logout(); router.replace("/");
            }}>⎋ Log out</button>
          </div>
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
              <select className={`${field} sm:ml-auto sm:w-40`} aria-label="Filter by month" value={month} onChange={(e) => setMonth(e.target.value)}>
                <option value="">All months</option>
                {months.map((m) => <option key={m} value={m}>{formatDate(`${m}-01`).replace(" 01,", "")}</option>)}
              </select>
            </div>
            {!shown.length && <p className="mt-6">No outings match these filters.</p>}
            <ul className="mt-6 grid gap-6 sm:grid-cols-2">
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
