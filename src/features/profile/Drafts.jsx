"use client";
import { Link, useRouter } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useTal3aData, updateTrip, deleteTrip } from "./data";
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
`;

function RouteStrip({ places = [] }) {
  const t = useTranslations("Drafts");
  const locale = useLocale();
  const stops = places.filter((p) => !p.transit);

  if (!stops.length) return null;

  return (
    <div className={`${soft} min-w-0 overflow-hidden p-3 sm:p-4`}>
      <p
        className={`text-[10px] font-bold leading-relaxed tracking-wide ${accent}`}
      >
        {t("routeLabel")}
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
                  animation: `tal3aStopPop 0.5s ease-out ${0.3 + i * 0.15}s both`,
                }}
              >
                <span
                  aria-hidden
                  className={`absolute top-3 h-0.5 bg-royal-purple/25 ${
                    i === 0 ? "start-1/2" : "start-0"
                  } ${i === stops.length - 1 ? "end-1/2" : "end-0"}`}
                />

                <span
                  className={`relative mx-auto flex size-6 items-center justify-center rounded-full border-2 text-xs font-bold ${
                    purpleDot
                      ? "border-sunny-gold bg-royal-purple text-white"
                      : "border-royal-purple bg-sunny-gold text-dark-plum"
                  }`}
                >
                  {digits(i + 1, locale)}
                </span>

                <div
                  className={`mx-1 mt-2 rounded-xl border-2 bg-white p-1.5 text-[11px] transition-transform duration-200 hover:-translate-y-0.5 dark:bg-deep-purple ${
                    purpleDot ? "border-sunny-gold" : "border-royal-purple"
                  }`}
                >
                  <small
                    className={`block font-bold leading-relaxed ${accent}`}
                  >
                    {t("stop", { number: digits(i + 1, locale) })}
                    {p.time && ` • ${digits(p.time, locale)}`}
                  </small>

                  <b className="block truncate" title={p.name}>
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

export default function Drafts() {
  const t = useTranslations("Drafts");
  const TYPES = useTypes();
  const locale = useLocale();
  const data = useTal3aData();
  const router = useRouter();

  if (!data) return <Loading />;

  const drafts = data.trips.filter((trip) => trip.status === "draft");

  const goNow = (id) => {
    updateTrip(id, (trip) => ({ ...trip, status: "active" }));
    router.push(`/profile/${id}`);
  };

  return (
    <Page>
      <style>{ANIMATIONS}</style>
      <Back>{t("back")}</Back>
      <Title en={t("title")} />
      <p className="mt-1 text-sm opacity-75">{t("subtitle")}</p>

      {!drafts.length ? (
        <Empty
          icon="📝"
          title={t("emptyTitle")}
          text={t("emptyText")}
          href="/outing"
          action={t("emptyAction")}
        />
      ) : (
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-5 lg:gap-6">
          {drafts.map((trip, i) => (
            <li
              key={trip.id}
              className={`tal3a-card ${card} flex min-w-0 flex-col overflow-hidden rounded-3xl border-[3px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
              style={{
                animation: `tal3aCardIn 0.6s ease-out ${i * 0.1}s both`,
              }}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:p-4">
                <span
                  className={`text-xs font-bold leading-relaxed ${accent}`}
                >
                  {TYPES[trip.type] ?? t("outing")}
                  <span className="ms-2 rounded-full bg-sunny-gold px-2 py-0.5 leading-relaxed text-dark-plum">
                    {t("draft")}
                  </span>
                </span>

                <h3 className="break-words text-lg">{trip.title}</h3>

                {trip.date && (
                  <p className="text-sm opacity-75">
                    {formatDate(trip.date, locale)}
                  </p>
                )}

                <RouteStrip places={trip.places} />

                {trip.planned != null && (
                  <p className="text-sm">
                    {t("plannedCost", {
                      amount: digits(trip.planned, locale),
                    })}
                  </p>
                )}

                <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row sm:justify-end">
                  <button
                    className={`${btn.gold} w-full text-center sm:w-auto`}
                    onClick={() => goNow(trip.id)}
                  >
                    {t("goNow")}
                  </button>

                  <Link
                    href={`/profile/${trip.id}`}
                    className={`${btn.line} w-full text-center sm:w-auto`}
                  >
                    {t("viewPlan")}
                  </Link>

                  <button
                    className={`${btn.line} w-full text-center sm:w-auto`}
                    onClick={() =>
                      window.confirm(t("deleteConfirm")) &&
                      deleteTrip(trip.id)
                    }
                  >
                    {t("delete")}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}