"use client";
import { Link } from "@/i18n/navigation";
import { use } from "react";
import { useTal3aData } from "./data";
import Wall from "./Wall";
import Journey, { TripActions, OverallRating } from "./Journey";
import { Page, Loading, Back, Photo, Title, Empty, TYPES, card, soft, btn, accent, formatDate } from "./ui";

const NotFound = () => (
  <Page><Back /><Empty icon="🧭" title="Outing not found" text="It isn’t saved in this browser." href="/profile" action="Go to Profile" /></Page>
);

export function OutingDetails({ params }) {
  const { id } = use(params);
  const data = useTal3aData();
  if (!data) return <Loading />;
  const trip = data.trips.find((t) => t.id === id);
  if (!trip) return <NotFound />;
  const count = data.memories.filter((m) => m.tripId === id).length;
  const facts = [
    ...(trip.budget != null ? [["Budget", `${trip.budget} EGP`]] : []),
    ...(trip.planned != null ? [["Planned cost (estimate)", `${trip.planned} EGP`]] : []),
    ...(trip.spent != null ? [[trip.partialSpend ? "Recorded Spending (partial)" : "Actual Total Spending", `${trip.spent} EGP`]] : []),
    ["Total Places", trip.placeCount],
    ...(trip.status !== "draft" ? [["Overall Outing Rating", <OverallRating key="r" trip={trip} />]] : []),
  ];
  return (
    <Page>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <Back />
        <div className="flex flex-wrap gap-2">
          <TripActions trip={trip} />
          <Link href={`/profile/add-memory?trip=${id}`} className={btn.line}>Add Memory</Link>
          <Link href={`/profile/${id}/memories`} className={btn.purple}>View Outing Memories ({count})</Link>
        </div>
      </div>
      <header className={`${card} overflow-hidden`}>
        <div className="relative">
          <Photo src={trip.image} alt={trip.title} className="h-72 w-full" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark-plum to-transparent p-6 pt-20 text-cream">
            <span className="mr-2 rounded-full bg-royal-purple px-3 py-1 text-xs font-bold">{TYPES[trip.type] ?? "Outing"}{trip.status !== "done" && ` • ${trip.status === "draft" ? "Draft" : "Live now"}`}</span>
            {trip.date && <span className="rounded-full bg-sunny-gold px-3 py-1 text-xs font-bold text-dark-plum">{formatDate(trip.date)}</span>}
            <h1 className="mt-3 text-3xl sm:text-4xl">{trip.title}</h1>
          </div>
        </div>
        <dl className="grid gap-3 p-5 sm:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label} className={`${soft} p-4`}><dt className="text-xs font-bold">{label}</dt><dd className={`text-xl font-bold ${accent}`}>{value}</dd></div>
          ))}
        </dl>
        {trip.people.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 px-5 pb-5 text-sm">
            <b>Participants:</b>
            {trip.people.map((p, i) => <span key={i} className={`${soft} px-3 py-1`}>{p}</span>)}
          </div>
        )}
      </header>

      <section className="mt-10">
        <Title en={trip.type === "sadrod" ? "Chronological Route Timeline" : "Places Visited"} />
        <Journey key={trip.status} trip={trip} memories={data.memories.filter((m) => m.tripId === id)} />
      </section>
    </Page>
  );
}

export function OutingMemories({ params }) {
  const { id } = use(params);
  const data = useTal3aData();
  if (!data) return <Loading />;
  const trip = data.trips.find((t) => t.id === id);
  if (!trip) return <NotFound />;
  const add = `/profile/add-memory?trip=${id}`;
  return (
    <Page>
      <Back href={`/profile/${id}`}>Back to outing details</Back>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl">{trip.title} memories</h1>
        <Link href={add} className={btn.gold}>＋ Add Memory</Link>
      </div>
      <Wall memories={data.memories.filter((m) => m.tripId === id)} trips={[trip]} empty={{ icon: "📷", title: "No memories captured for this outing yet", text: "Upload your favorite photos to keep the moments alive.", href: add, action: "Add Memory" }} />
    </Page>
  );
}
