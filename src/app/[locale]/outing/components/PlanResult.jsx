
"use client";

import { useTranslations } from "next-intl";
import Icon from "./Icons";
import GeoMap, { mapsLink } from "./GeoMap";
import { SLOT_LABEL, TRANSPORT } from "../lib/planner";

const CARD =
  "min-w-0 rounded-card bg-white p-4 shadow-card dark:bg-deep-purple sm:p-6";

const SLOT_ICON = {
  arrive: "train",
  breakfast: "coffee",
  visit: "landmark",
  sea: "waves",
  lunch: "utensils",
  dessert: "iceCream",
  leave: "house",
};

const TRANSPORT_ICON = {
  walk: "walk",
  micro: "bus",
  taxi: "taxi",
};

export default function PlanResult({
  mode,
  plan,
  budget,
  people,
  preferred,
  onTransport,
  onShuffle,
  onEdit,
  onSave,
  trip,
}) {
  const t = useTranslations("Outing.result");
  const { stops, rides, transport, transportCost, places, spare, total } = plan;

  const day = mode === "daytrip";

  const title = day
    ? t("titles.daytrip")
    : mode === "group"
      ? t("titles.group")
      : t("titles.solo");

  const pct = (v) => (total ? (v / total) * 100 : 0);
  const curr = t("currency");

  const getTransportName = (key) => {
    try {
      return t(`transportLabels.${key}`);
    } catch {
      return TRANSPORT[key]?.label || key;
    }
  };

  const getSlotName = (slot) => {
    try {
      return t(`slots.${slot}`);
    } catch {
      return SLOT_LABEL[slot] || slot;
    }
  };

  return (
    <div className="out-rise mx-auto mt-2 w-full max-w-6xl min-w-0">

      {/* Banner */}
      <div className="relative flex flex-col gap-5 overflow-hidden rounded-[24px] bg-gradient-to-br from-royal-purple to-deep-purple p-5 text-cream sm:rounded-[28px] sm:p-7 lg:flex-row lg:items-end lg:justify-between">

        <div className="relative z-10 min-w-0">
          <p className="text-xs font-extrabold tracking-[.25em] text-sunny-gold">
            {t("badge")}
          </p>

          <h2 className="mt-1 break-words text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
            {title}
          </h2>

          <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold sm:text-sm">
            {day && (
              <Pill icon="clock">
                {t("arrive", { time: stops[0].time })}
              </Pill>
            )}

            {mode === "group" && (
              <Pill icon="users">
                {t("peopleCount", { count: people.length })}
              </Pill>
            )}

            <Pill icon={TRANSPORT_ICON[transport]}>
              {getTransportName(transport)}
            </Pill>

            <Pill icon="pin">
              {t("stopsCount", { count: stops.length })}
            </Pill>
          </div>
        </div>

        <div className="relative z-10 text-start lg:text-end">
          <small className="block text-sm opacity-80">
            {mode === "group" ? t("perPerson") : t("yourBudget")}
          </small>

          <b className="block break-words text-4xl font-extrabold text-sunny-gold sm:text-5xl lg:text-6xl">
            {curr} {total}
          </b>
        </div>

        <span className="absolute -end-10 -top-14 h-56 w-56 rounded-full bg-sunny-gold/30 blur-3xl" />
      </div>

      {/* Budget Breakdown */}
      <div className={`${CARD} mt-4`}>
        <div className="mb-3 flex h-3 overflow-hidden rounded-full bg-royal-purple/10">
          <i
            style={{ width: `${pct(places)}%` }}
            className="block bg-royal-purple"
          />

          <i
            style={{ width: `${pct(transportCost)}%` }}
            className="block bg-alex-blue"
          />

          <i
            style={{ width: `${pct(spare)}%` }}
            className="block bg-sunny-gold"
          />
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-3 text-xs text-foreground/70 sm:text-sm">
          <Dot c="bg-royal-purple">
            {t("breakdown.places", { amount: `${curr} ${places}` })}
          </Dot>

          <Dot c="bg-alex-blue">
            {t("breakdown.transport", {
              amount: `${curr} ${transportCost}`,
            })}
          </Dot>

          <Dot c="bg-sunny-gold">
            {t("breakdown.spare", { amount: `${curr} ${spare}` })}
          </Dot>
        </div>

        {total > budget && (
          <p className="mt-3 text-xs text-foreground/70 sm:text-sm">
            {t("breakdown.tightBudget")}
          </p>
        )}

        {transport !== preferred && (
          <p className="mt-3 text-xs text-foreground/70 sm:text-sm">
            {t("breakdown.switchedTransport", {
              mode: getTransportName(transport),
            })}
          </p>
        )}
      </div>

      {/* Main Content */}
      <div className="mt-4 grid min-w-0 items-stretch gap-4 sm:gap-5 lg:grid-cols-[7fr_5fr]">

        {/* Stops */}
        <div className={`${CARD} flex min-w-0 flex-col`}>
          <h3 className="mb-3 text-lg font-extrabold sm:text-xl">
            {day ? t("stopsTitle.daytrip") : t("stopsTitle.default")}
          </h3>

          <ol className="relative flex min-w-0 flex-1 flex-col">
            {stops.map((s, i) => {
              const edge =
                day && (s.slot === "arrive" || s.slot === "leave");

              return (
                <li
                  key={`${s.slot}-${s.name}`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                  className={`out-rise grid min-w-0 flex-1 items-center gap-2 py-2 sm:gap-3.5 ${
                    day
                      ? "grid-cols-[42px_40px_minmax(0,1fr)] sm:grid-cols-[56px_44px_minmax(0,1fr)]"
                      : "grid-cols-[40px_minmax(0,1fr)] sm:grid-cols-[44px_minmax(0,1fr)]"
                  }`}
                >
                  {day && (
                    <span className="text-xs font-extrabold text-royal-purple dark:text-sunny-gold sm:text-sm">
                      {s.time}
                    </span>
                  )}

                  <Dot2 gold={edge}>
                    <Icon name={SLOT_ICON[s.slot]} />
                  </Dot2>

                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-2xl bg-royal-purple/10 px-2.5 py-3 dark:bg-cream/10 sm:flex-nowrap sm:px-3.5">
                    <div className="min-w-0 flex-1">
                      <small className="block text-xs font-semibold text-foreground/60">
                        {getSlotName(s.slot)}
                      </small>

                      <b className="block break-words text-sm leading-snug sm:text-base">
                        {s.name}
                      </b>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {!edge && (
                        <span className="whitespace-nowrap rounded-full bg-white px-2 py-1 text-xs font-extrabold dark:bg-deep-purple sm:px-2.5 sm:text-sm">
                          {s.cost
                            ? `${curr} ${s.cost}`
                            : t("free")}
                        </span>
                      )}

                      <a
                        href={mapsLink(s)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("openMaps")}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-royal-purple dark:bg-deep-purple dark:text-sunny-gold sm:h-9 sm:w-9"
                      >
                        <Icon name="pin" size={17} />
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}

            {/* Transportation Row */}
            {!day && (
              <li className="grid min-w-0 flex-1 grid-cols-[40px_minmax(0,1fr)] items-center gap-2 py-2 sm:grid-cols-[44px_minmax(0,1fr)] sm:gap-3.5">
                <Dot2>
                  <Icon name={TRANSPORT_ICON[transport]} />
                </Dot2>

                <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-2xl bg-royal-purple/10 px-3 py-3 dark:bg-cream/10 sm:flex-nowrap sm:px-3.5">
                  <div className="min-w-0">
                    <small className="block text-xs font-semibold text-foreground/60">
                      {t("transportationRow")}
                    </small>

                    <b className="text-sm sm:text-base">
                      {getTransportName(transport)}
                    </b>
                  </div>

                  <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-extrabold dark:bg-deep-purple sm:text-sm">
                    {transportCost
                      ? `${curr} ${transportCost}`
                      : t("free")}
                  </span>
                </div>
              </li>
            )}
          </ol>
        </div>

        {/* Right Column */}
        <div className="flex min-w-0 flex-col gap-4">

          {/* Transportation */}
          <div className={CARD}>
            <h3 className="text-lg font-extrabold sm:text-xl">
              {t("gettingAround")}
            </h3>

            <p className="mt-1 text-xs text-foreground/70 sm:text-sm">
              {t("ridesSummary", {
                ridesCount: t("ridesCount", { count: rides }),
                cost: transportCost
                  ? `${curr} ${transportCost}`
                  : t("free"),
              })}
            </p>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {Object.entries(TRANSPORT).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onTransport(key)}
                  className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border-[1.5px] px-1 py-3 text-xs font-bold transition active:scale-95 sm:rounded-2xl sm:px-2 sm:text-sm ${
                    preferred === key
                      ? "border-royal-purple bg-royal-purple text-white dark:border-sunny-gold dark:bg-sunny-gold dark:text-dark-plum"
                      : "border-royal-purple/20 bg-royal-purple/5 dark:border-cream/20 dark:bg-cream/10"
                  }`}
                >
                  <Icon name={TRANSPORT_ICON[key]} size={22} />

                  <span className="text-center break-words">
                    {getTransportName(key)}
                  </span>

                  <small className="text-center text-[10px] font-semibold opacity-80 sm:text-xs">
                    {item.fare
                      ? t("perRide", { fare: `${curr} ${item.fare}` })
                      : t("free")}
                  </small>
                </button>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className={`${CARD} flex min-w-0 flex-1 flex-col`}>
            <h3 className="mb-3 text-lg font-extrabold sm:text-xl">
              {t("onTheMap")}
            </h3>

            <div className="min-h-[260px] flex-1 overflow-hidden rounded-2xl [&>*]:h-full [&>*]:min-h-[260px]">
              <GeoMap stops={stops} />
            </div>

            <a
              href={
                "https://www.google.com/maps/dir/" +
                stops.map((s) => encodeURIComponent(s.q)).join("/")
              }
              target="_blank"
              rel="noopener noreferrer"
              className="out-shine mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-sunny-gold px-4 py-3 text-sm font-extrabold text-dark-plum transition active:scale-95 sm:w-fit sm:self-start sm:px-5"
            >
              <Icon name="route" size={18} />
              {t("openWholeRoute")}
            </a>
          </div>

          {/* Actions */}
          <div className={CARD}>
            <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-3 sm:gap-3">
                            <button
                type="button"
                onClick={() => onSave("draft")}
                className="inline-flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-royal-purple px-2 py-3 text-sm font-extrabold text-royal-purple transition active:scale-95 dark:border-sunny-gold dark:text-sunny-gold sm:rounded-2xl sm:px-3"
              >
                <Icon name="bookmark" size={17} />
                {t("actions.draft")}
              </button>

              <button
                type="button"
                onClick={() => onSave("active")}
                className="out-shine inline-flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-sunny-gold px-2 py-3 text-sm font-extrabold text-dark-plum transition active:scale-95 sm:rounded-2xl sm:px-3"
              >
                <Icon name="route" size={17} />
                {t("actions.goNow")}
              </button>

              <button
                type="button"
                onClick={onShuffle}
                className="inline-flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-royal-purple px-2 py-3 text-sm font-extrabold text-royal-purple transition active:scale-95 dark:border-sunny-gold dark:text-sunny-gold sm:rounded-2xl sm:px-3"
              >
                <Icon name="shuffle" size={17} />
                {t("actions.shuffle")}
              </button>

              <button
                type="button"
                onClick={onEdit}
                className="inline-flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-royal-purple px-2 py-3 text-sm font-extrabold text-royal-purple transition active:scale-95 dark:border-sunny-gold dark:text-sunny-gold sm:rounded-2xl sm:px-3"
              >
                <Icon name="pencil" size={17} />
                {t("actions.edit")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const Pill = ({ icon, children }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1">
    <Icon name={icon} size={15} />
    {children}
  </span>
);

const Dot = ({ c, children }) => (
  <span className="flex items-center gap-1.5">
    <i className={`h-2.5 w-2.5 shrink-0 rounded-full ${c}`} />
    {children}
  </span>
);

const Dot2 = ({ gold, children }) => (
  <span
    className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full sm:h-11 sm:w-11 ${
      gold
        ? "bg-sunny-gold text-dark-plum"
        : "bg-royal-purple text-white"
    }`}
  >
    {children}
  </span>
);
