"use client";

import { Link } from "@/i18n/navigation";
import { use } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useTal3aData } from "./data";
import Wall from "./Wall";
import Journey, { TripActions, OverallRating } from "./Journey";
import {
  Page,
  Loading,
  Back,
  Title,
  Empty,
  useTypes,
  card,
  soft,
  btn,
  accent,
  formatDate,
  digits,
} from "./ui";

const NotFound = () => {
  const t = useTranslations("OutingViews");

  return (
    <Page>
      <Back>{t("back")}</Back>
      <Empty
        icon="🧭"
        title={t("notFoundTitle")}
        text={t("notFoundText")}
        href="/profile"
        action={t("notFoundAction")}
      />
    </Page>
  );
};

// Route Timeline
function RouteStrip({ places }) {
  const t = useTranslations("OutingViews");
  const locale = useLocale();
  const stops = (places ?? []).filter((p) => !p.transit);

  if (!stops.length) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-royal-purple/10 bg-white p-4 shadow-sm sm:p-5 dark:border-cream/10 dark:bg-deep-purple">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p
            className={`text-[10px] font-bold leading-relaxed tracking-[0.16em] ${accent}`}
          >
            {t("routeLabel")}
          </p>
          <h3 className="mt-1 text-sm font-bold leading-relaxed text-dark-plum dark:text-cream">
            {t("orderOfVisit")}
          </h3>
        </div>

        <span className="rounded-full bg-royal-purple/10 px-3 py-1 text-[10px] font-bold leading-relaxed text-royal-purple dark:bg-cream/10 dark:text-cream">
          {t("stopsCount", { count: digits(stops.length, locale) })}
        </span>
      </div>

      {/* Timeline */}
      <div className="mt-6 overflow-x-auto pb-2">
        <ol className="flex min-w-max items-start sm:min-w-0">
          {stops.map((p, i) => {
            const purpleDot = i % 2 === 0;

            return (
              <li
                key={p.key ?? `${p.name}-${i}`}
                className="relative flex min-w-36 flex-1 flex-col items-center text-center sm:min-w-0"
              >
                {/* Timeline Line */}
                {i !== stops.length - 1 && (
                  <span className="absolute start-1/2 top-4 h-[2px] w-full bg-gradient-to-r from-royal-purple/60 to-sunny-gold/60 rtl:bg-gradient-to-l" />
                )}

                {/* Number */}
                <span
                  className={`relative z-10 flex size-8 items-center justify-center rounded-full text-xs font-extrabold shadow-sm ring-4 ring-white dark:ring-deep-purple ${
                    purpleDot
                      ? "bg-royal-purple text-white"
                      : "bg-sunny-gold text-dark-plum"
                  }`}
                >
                  {digits(i + 1, locale)}
                </span>

                {/* Stop Info */}
                <div className="mt-3 flex w-full flex-col items-center px-2">
                  <span
                    className={`text-[9px] font-bold uppercase leading-relaxed tracking-wider ${accent}`}
                  >
                    {t("stop", { number: digits(i + 1, locale) })}
                  </span>

                  <b
                    className="mt-1.5 max-w-full truncate text-xs font-bold text-dark-plum dark:text-cream"
                    title={p.name}
                  >
                    {p.name}
                  </b>

                  {p.time && (
                    <span
                      dir="ltr"
                      className="mt-1.5 text-[10px] font-medium text-dark-plum/50 dark:text-cream/50"
                    >
                      {digits(p.time, locale)}
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

// Outing Details Page
export function OutingDetails({ params }) {
  const { id } = use(params);
  const t = useTranslations("OutingViews");
  const TYPES = useTypes();
  const locale = useLocale();
  const data = useTal3aData();

  if (!data) return <Loading />;

  const trip = data.trips.find((tr) => tr.id === id);

  if (!trip) return <NotFound />;

  const egp = (v) => `${digits(v, locale)} ${t("egp")}`;

  const facts = [
    ...(trip.budget != null ? [[t("facts.budget"), egp(trip.budget)]] : []),

    ...(trip.planned != null ? [[t("facts.planned"), egp(trip.planned)]] : []),

    ...(trip.spent != null
      ? [
          [
            trip.partialSpend
              ? t("facts.spentPartial")
              : t("facts.spentActual"),
            egp(trip.spent),
          ],
        ]
      : []),

    [t("facts.totalPlaces"), digits(trip.placeCount, locale)],

    ...(trip.status !== "draft"
      ? [[t("facts.overallRating"), <OverallRating key="r" trip={trip} />]]
      : []),
  ];

  return (
    <Page>
      <div className="mb-3">
        <Back>{t("back")}</Back>
      </div>

      {/* Main Header */}
      <header className="overflow-hidden rounded-card border border-royal-purple/10 bg-white shadow-card dark:border-cream/10 dark:bg-deep-purple">
        {/* Title Area */}
        <div className="border-b border-royal-purple/10 bg-white px-5 py-6 text-dark-plum dark:border-cream/10 dark:bg-dark-plum dark:text-cream sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-royal-purple px-3 py-1 text-xs font-bold leading-relaxed text-white">
              {TYPES[trip.type] ?? t("outing")}
              {trip.status === "draft" && ` • ${t("draft")}`}
            </span>

            {trip.date && (
              <span className="rounded-full bg-sunny-gold px-3 py-1 text-xs font-bold leading-relaxed text-dark-plum">
                {formatDate(trip.date, locale)}
              </span>
            )}
          </div>

          <h1 className="mt-3 break-words text-3xl sm:text-4xl">
            {trip.title}
          </h1>

          <div className="mt-5">
            <RouteStrip places={trip.places} />
          </div>
        </div>

        {/* Outing Statistics */}
        <dl className="grid gap-3 bg-white p-5 sm:grid-cols-2 lg:grid-cols-3 dark:bg-[#2B1B45]">
          {facts.map(([label, value]) => (
            <div
              key={label}
              className="flex min-w-0 flex-col justify-center gap-2 rounded-xl border border-royal-purple/10 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-cream/10 dark:bg-deep-purple"
            >
              <dt className="text-xs font-bold text-dark-plum/70 dark:text-cream/70">
                {label}
              </dt>

              <dd className={`break-words text-xl font-bold ${accent}`}>
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Participants and Actions */}
        <div className="flex flex-col gap-5 border-t border-royal-purple/10 bg-white px-5 py-5 dark:border-cream/10 dark:bg-dark-plum/60">
          {trip.people.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <b className="text-dark-plum dark:text-cream">
                {t("participants")}
              </b>

              {trip.people.map((p, i) => (
                <span
                  key={i}
                  className="rounded-lg border border-royal-purple/15 bg-white px-3 py-1.5 text-sm font-medium text-dark-plum shadow-sm dark:border-cream/10 dark:bg-deep-purple dark:text-cream"
                >
                  {p}
                </span>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
            <TripActions trip={trip} />

            <Link
              href={`/profile/add-memory?trip=${id}`}
              className={`${btn.purple} w-full rounded-xl sm:w-auto`}
            >
              {t("addMemory")}
            </Link>

            {trip.status !== "draft" && (
              <Link
                href={`/profile/${trip.id}/memories`}
                className={`${btn.purple} w-full rounded-xl sm:w-auto`}
              >
                {t("viewMemories")}
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Places and Journey */}
      <section className="mt-10 sm:mt-12">
        <Title
          en={trip.type === "sadrod" ? t("timelineTitle") : t("placesVisited")}
        />

        <div className="mt-5">
          <Journey
            key={trip.status}
            trip={trip}
            memories={data.memories.filter((m) => m.tripId === id)}
          />
        </div>
      </section>
    </Page>
  );
}

// Outing Memories Page
export function OutingMemories({ params }) {
  const { id } = use(params);
  const t = useTranslations("OutingViews");
  const data = useTal3aData();

  if (!data) return <Loading />;

  const trip = data.trips.find((tr) => tr.id === id);

  if (!trip) return <NotFound />;

  const add = `/profile/add-memory?trip=${id}`;

  return (
    <Page>
      <Back href={`/profile/${id}`}>{t("backToDetails")}</Back>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="break-words text-3xl">
          {t("memoriesOf", { title: trip.title })}
        </h1>

        <Link href={add} className={btn.gold}>
          {t("addMemoryPlus")}
        </Link>
      </div>

      <Wall
        memories={data.memories.filter((m) => m.tripId === id)}
        trips={[trip]}
        empty={{
          icon: "📷",
          title: t("emptyTitle"),
          text: t("emptyText"),
          href: add,
          action: t("addMemory"),
        }}
      />
    </Page>
  );
}
