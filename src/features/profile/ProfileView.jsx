"use client";

import { Link } from "@/i18n/navigation";
import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useAuth } from "@/context/AuthContext";
import { useTal3aData, saveProfile, compress, clearAllData } from "./data";
import Wall from "./Wall";
import {
  Page,
  Loading,
  Photo,
  Stars,
  Title,
  Empty,
  TYPES,
  card,
  soft,
  field,
  btn,
  accent,
  formatDate,
} from "./ui";

// Animations
const ANIMATIONS = `
@keyframes tal3aCardIn {
  from { opacity: 0; transform: translateY(24px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes tal3aStopPop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .tal3a-card, .tal3a-stop {
    animation: none !important;
  }
}

@media (min-width: 1024px) {
  .tal3a-memories-wall [data-memory-card],
  .tal3a-memories-wall > div > div > article,
  .tal3a-memories-wall > div > div > li,
  .tal3a-memories-wall > div > div > div {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .tal3a-memories-wall [data-memory-card]:nth-child(odd),
  .tal3a-memories-wall > div > div > article:nth-child(odd),
  .tal3a-memories-wall > div > div > li:nth-child(odd),
  .tal3a-memories-wall > div > div > div:nth-child(odd) {
    transform: rotate(-2.5deg);
  }

  .tal3a-memories-wall [data-memory-card]:nth-child(even),
  .tal3a-memories-wall > div > div > article:nth-child(even),
  .tal3a-memories-wall > div > div > li:nth-child(even),
  .tal3a-memories-wall > div > div > div:nth-child(even) {
    transform: rotate(2.5deg);
  }

  .tal3a-memories-wall [data-memory-card]:nth-child(4n+1),
  .tal3a-memories-wall > div > div > article:nth-child(4n+1),
  .tal3a-memories-wall > div > div > li:nth-child(4n+1),
  .tal3a-memories-wall > div > div > div:nth-child(4n+1) {
    transform: rotate(-3deg);
  }

  .tal3a-memories-wall [data-memory-card]:nth-child(4n+2),
  .tal3a-memories-wall > div > div > article:nth-child(4n+2),
  .tal3a-memories-wall > div > div > li:nth-child(4n+2),
  .tal3a-memories-wall > div > div > div:nth-child(4n+2) {
    transform: rotate(2deg);
  }

  .tal3a-memories-wall [data-memory-card]:nth-child(4n+3),
  .tal3a-memories-wall > div > div > article:nth-child(4n+3),
  .tal3a-memories-wall > div > div > li:nth-child(4n+3),
  .tal3a-memories-wall > div > div > div:nth-child(4n+3) {
    transform: rotate(-1.5deg);
  }

  .tal3a-memories-wall [data-memory-card]:nth-child(4n),
  .tal3a-memories-wall > div > div > article:nth-child(4n),
  .tal3a-memories-wall > div > div > li:nth-child(4n),
  .tal3a-memories-wall > div > div > div:nth-child(4n) {
    transform: rotate(3deg);
  }

  .tal3a-memories-wall [data-memory-card]:hover,
  .tal3a-memories-wall > div > div > article:hover,
  .tal3a-memories-wall > div > div > li:hover,
  .tal3a-memories-wall > div > div > div:hover {
    transform: rotate(0deg) translateY(-4px);
  }
}
`;

function EditProfile({ profile, onClose }) {
  const [form, setForm] = useState(profile);
  const [error, setError] = useState("");

  const set = (key, value) =>
    setForm((f) => ({ ...f, [key]: value }));

  const save = () => {
    try {
      saveProfile(form);
      onClose();
    } catch {
      setError("Storage is full. Try a smaller photo.");
    }
  };

  return (
    <div className={`${soft} mt-5 grid gap-3 p-4 sm:grid-cols-2`}>
      <label className="text-sm font-bold">
        Name
        <input
          className={field}
          value={form.name ?? ""}
          onChange={(e) => set("name", e.target.value)}
        />
      </label>

      <label className="text-sm font-bold">
        Username
        <input
          className={field}
          value={form.username ?? ""}
          onChange={(e) =>
            set("username", e.target.value.replace(/[@\s]/g, ""))
          }
        />
      </label>

      <label className="text-sm font-bold sm:col-span-2">
        Profile photo
        <input
          type="file"
          accept="image/*"
          className={field}
          onChange={async (e) => {
            const f = e.target.files[0];

            if (f) {
              try {
                set("avatar", await compress(f, 300));
              } catch {
                setError("Couldn’t read that image.");
              }
            }
          }}
        />
      </label>

      {error && <p role="alert">{error}</p>}

      <div className="flex flex-wrap gap-3">
        <button className={btn.purple} onClick={save}>
          Save profile
        </button>

        <button className={btn.line} onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}

function RouteStrip({ places }) {
  const stops = places.filter((p) => !p.transit);

  if (!stops.length) return null;

  return (
    <div className={`${soft} min-w-0 overflow-hidden p-3 sm:p-4`}>
      <p className={`text-[10px] font-bold tracking-wide ${accent}`}>
        OUTING ROUTE • ORDER OF VISIT
      </p>

      <div className="mt-3 overflow-x-auto pb-1">
        <ol className="flex min-w-max sm:min-w-0">
          {stops.map((p, i) => {
            const purpleDot = i % 2 === 0;

            return (
              <li
                key={i}
                className="tal3a-stop relative min-w-32 flex-1 text-center sm:min-w-0"
                style={{
                  animation: `tal3aStopPop 0.5s ease-out ${
                    0.3 + i * 0.15
                  }s both`,
                }}
              >
                <span
                  aria-hidden
                  className={`absolute top-3 h-0.5 bg-royal-purple/25 ${
                    i === 0 ? "left-1/2" : "left-0"
                  } ${
                    i === stops.length - 1 ? "right-1/2" : "right-0"
                  }`}
                />

                <span
                  className={`relative mx-auto flex size-6 items-center justify-center rounded-full border-2 text-xs font-bold ${
                    purpleDot
                      ? "border-sunny-gold bg-royal-purple text-white"
                      : "border-royal-purple bg-sunny-gold text-dark-plum"
                  }`}
                >
                  {i + 1}
                </span>

                <div
                  className={`mx-1 mt-2 rounded-xl border-2 bg-white p-1.5 text-[11px] transition-transform duration-200 hover:-translate-y-0.5 dark:bg-deep-purple ${
                    purpleDot
                      ? "border-sunny-gold"
                      : "border-royal-purple"
                  }`}
                >
                  <small className={`block font-bold ${accent}`}>
                    Stop {i + 1}
                    {p.time && ` • ${p.time}`}
                  </small>

                  <b
                    className="block truncate"
                    title={p.name}
                  >
                    {p.name}
                  </b>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function OutingCard({ trip, index }) {
  const route = trip.type === "sadrod";

  return (
    <li
      className={`tal3a-card ${card} flex min-w-0 flex-col overflow-hidden rounded-3xl border-[3px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        route ? "border-sunny-gold" : ""
      }`}
      style={{
        animation: `tal3aCardIn 0.6s ease-out ${index * 0.1}s both`,
      }}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:p-4">
        <span className={`text-xs font-bold ${accent}`}>
          {TYPES[trip.type] ?? "Outing"}

          {trip.status !== "done" && (
            <span className="ml-2 rounded-full bg-sunny-gold px-2 py-0.5 text-dark-plum">
              {trip.status === "draft" ? "Draft" : "Live now"}
            </span>
          )}
        </span>

        <h3 className="break-words text-lg">
          {trip.title}
        </h3>

        <p className="text-sm opacity-75">
          {formatDate(trip.date)}
        </p>

        <Stars value={trip.rating} />

        <RouteStrip places={trip.places} />

        {trip.spent != null && trip.status !== "draft" && (
          <p className="text-sm">
            {trip.spent} EGP
            {trip.partialSpend && " recorded"}
          </p>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row sm:justify-end">
          <Link
            href={`/profile/${trip.id}`}
            className={`${btn.purple} w-full text-center sm:w-auto`}
          >
            View Details
          </Link>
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
  const [visibleCount, setVisibleCount] = useState(5);

  if (!data) return <Loading />;

  const { memories, profile } = data;

  const trips = data.trips.filter(
    (t) => t.status !== "draft"
  );

  const draftCount = data.trips.length - trips.length;

  const counted = trips.filter(
    (t) => t.status !== "draft"
  );

  const visits = {};

  counted.forEach((t) =>
    new Map(
      t.places
        .filter((p) => p.key)
        .map((p) => [p.key, p.name])
    ).forEach((placeName, key) => {
      visits[key] = {
        name: placeName,
        count: (visits[key]?.count ?? 0) + 1,
      };
    })
  );

  const favorite = Object.values(visits).sort(
    (a, b) => b.count - a.count
  )[0];

  const ofType = (key) =>
    counted.filter((t) => t.type === key).length;

  const stats = [
    [
      "Total Outings",
      counted.length,
      Object.entries(TYPES)
        .map(([key, label]) => `${ofType(key)} ${label}`)
        .join(" • "),
    ],
    [
      "Places Visited",
      Object.keys(visits).length,
      "Different places",
    ],
    ...(favorite
      ? [
          [
            "Favorite Spot",
            favorite.name,
            `Visited ${favorite.count} ${
              favorite.count === 1 ? "time" : "times"
            }`,
          ],
        ]
      : []),
  ];

  const months = [
    ...new Set(
      trips.map((t) => t.date.slice(0, 7)).filter(Boolean)
    ),
  ];

  const shown = trips.filter(
    (t) =>
      (!type || t.type === type) &&
      (!month || t.date.startsWith(month))
  );

  // Show only 5 outings initially
  const visibleTrips = shown.slice(0, visibleCount);

  const name = profile.name || "Tal3a Explorer";

  // Reset pagination when filters change
  const handleTypeChange = (key) => {
    setType(key);
    setVisibleCount(5);
  };

  const handleMonthChange = (value) => {
    setMonth(value);
    setVisibleCount(5);
  };

  const handleShowMore = () => {
    setVisibleCount((current) =>
      Math.min(current + 5, shown.length)
    );
  };

  return (
    <Page>
      <style>{ANIMATIONS}</style>

      {/* Profile Header */}
      <section className={`${card} animate-hero-rise p-4 sm:p-6`}>
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-5 sm:text-left">
          <Photo
            src={profile.avatar}
            alt={name}
            className="size-28 shrink-0 rounded-full border-4 border-sunny-gold"
          />

          <div className="w-full min-w-0 sm:flex-1">
            <h1 className="break-words text-3xl sm:text-4xl">
              {name}
            </h1>

            {profile.username && (
              <span className="inline-block rounded-full bg-royal-purple px-3 text-sm font-bold text-white">
                @{profile.username}
              </span>
            )}

            <p className={`mt-1 ${accent}`}>
              A new tal3a in Alexandria
            </p>

            <p className="text-sm opacity-75">
              Welcome back
              {profile.name
                ? `, ${profile.name.split(" ")[0]}`
                : ""}! Ready for your next outing?
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto">
            <button
              className={btn.line}
              onClick={() => setEditing(!editing)}
            >
               Edit Profile
            </button>

            <Link
              href="/profile/drafts"
              className={btn.line}
            >
              Drafts
              {draftCount > 0 && ` (${draftCount})`}
            </Link>

            <button
              className="rounded-xl border border-red-500/40 bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-700 active:scale-[0.99]"
              onClick={() => {
                if (
                  !window.confirm(
                    "Log out? This also deletes the outings, memories and profile details saved on this device."
                  )
                )
                  return;

                clearAllData();
                logout();
                router.replace("/");
              }}
            >
              Log out
            </button>
          </div>
        </div>

        {editing && (
          <EditProfile
            profile={profile}
            onClose={() => setEditing(false)}
          />
        )}

        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map(([label, value, hint]) => (
            <div key={label} className={`${soft} min-w-0 p-4`}>
              <dt className="text-sm font-bold">
                {label}
              </dt>

              <dd className={`break-words font-heading text-2xl font-extrabold ${accent}`}>
                {value}
              </dd>

              <dd className="text-xs opacity-75">
                {hint}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* My Tal3aty */}
      <section className="mt-10 sm:mt-12">
        <Title en="My Tal3aty" />

        {!trips.length ? (
          <Empty
            icon="🏖️"
            title="Your Alexandria adventures start here!"
            text="Discover places, plan your next outing, and create new memories."
            href="/spots"
            action="Explore Places"
          />
        ) : (
          <>
            {/* Filters */}
            <div
              className={`${card} mt-5 flex flex-col gap-3 p-3 sm:flex-row sm:flex-wrap sm:items-center`}
            >
              <div className="flex flex-wrap gap-2">
                {[["", "All Outings"], ...Object.entries(TYPES)].map(
                  ([key, label]) => (
                    <button
                      key={key}
                      aria-pressed={type === key}
                      onClick={() => handleTypeChange(key)}
                      className={
                        type === key
                          ? btn.gold
                          : `${soft} cursor-pointer px-3 py-2 text-sm font-bold sm:px-4`
                      }
                    >
                      {label}
                    </button>
                  )
                )}
              </div>

              <select
                className={`${field} w-full sm:ml-auto sm:w-40`}
                aria-label="Filter by month"
                value={month}
                onChange={(e) =>
                  handleMonthChange(e.target.value)
                }
              >
                <option value="">All months</option>

                {months.map((m) => (
                  <option key={m} value={m}>
                    {formatDate(`${m}-01`).replace(" 01,", "")}
                  </option>
                ))}
              </select>
            </div>

            {!shown.length && (
              <p className="mt-6">
                No outings match these filters.
              </p>
            )}

            {/* Outings List */}
            <ul className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-5 lg:gap-6">
              {visibleTrips.map((t, i) => (
                <OutingCard
                  key={t.id}
                  index={i}
                  trip={t}
                />
              ))}
            </ul>
            {/* Show More */}
            {shown.length > visibleCount && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={handleShowMore}
                  className={`${btn.purple} w-full max-w-xs justify-center text-center`}
                  aria-label="Show more outings"
                >
                  Show More
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Our Little Memories */}
      <section className="mt-10 sm:mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Title en="Our Little Memories" />

          {trips.length > 0 && (
            <Link
              href="/profile/add-memory"
              className={btn.gold}
            >
              ＋ Add Memory
            </Link>
          )}
        </div>

        <div className="tal3a-memories-wall [&>div>div]:lg:gap-6 [&>div>div>article_img]:lg:scale-[1.02]">
          <Wall
            memories={memories}
            trips={trips}
            empty={{
              icon: "📌",
              title: "Our Little Memories is waiting for its first pin!",
              text: "Your photos from every outing will collect here.",
              ...(trips.length && {
                href: "/profile/add-memory",
                action: "Pin First Memory",
              }),
            }}
          />
        </div>
      </section>
    </Page>
  );
}