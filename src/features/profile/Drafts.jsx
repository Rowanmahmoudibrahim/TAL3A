"use client";
import { Link, useRouter } from "@/i18n/navigation";
import { useTal3aData, updateTrip, deleteTrip } from "./data";
import { Page, Loading, Back, Title, Empty, TYPES, card, soft, btn, accent, formatDate } from "./ui";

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
                  animation: `tal3aStopPop 0.5s ease-out ${0.3 + i * 0.15}s both`,
                }}
              >
                <span
                  aria-hidden
                  className={`absolute top-3 h-0.5 bg-royal-purple/25 ${
                    i === 0 ? "left-1/2" : "left-0"
                  } ${i === stops.length - 1 ? "right-1/2" : "right-0"}`}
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
                    purpleDot ? "border-sunny-gold" : "border-royal-purple"
                  }`}
                >
                  <small className={`block font-bold ${accent}`}>
                    Stop {i + 1}
                    {p.time && ` • ${p.time}`}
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
  const data = useTal3aData();
  const router = useRouter();
  if (!data) return <Loading />;

  const drafts = data.trips.filter((t) => t.status === "draft");

  const goNow = (id) => {
    updateTrip(id, (t) => ({ ...t, status: "active" }));
    router.push(`/profile/${id}`);
  };

  return (
    <Page>
      <style>{ANIMATIONS}</style>
      <Back />
      <Title en="Drafts" />
      <p className="mt-1 text-sm opacity-75">
        Plans you saved from the Outing page, waiting for you to go.
      </p>

      {!drafts.length ? (
        <Empty
          icon="📝"
          title="No drafts yet"
          text="Plan an outing and press “Save as Draft” to keep it here."
          href="/outing"
          action="Plan an Outing"
        />
      ) : (
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-5 lg:gap-6">
          {drafts.map((t, i) => (
            <li
              key={t.id}
              className={`tal3a-card ${card} flex min-w-0 flex-col overflow-hidden rounded-3xl border-[3px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
              style={{ animation: `tal3aCardIn 0.6s ease-out ${i * 0.1}s both` }}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:p-4">
                <span className={`text-xs font-bold ${accent}`}>
                  {TYPES[t.type] ?? "Outing"}
                  <span className="ml-2 rounded-full bg-sunny-gold px-2 py-0.5 text-dark-plum">
                    Draft
                  </span>
                </span>

                <h3 className="break-words text-lg">{t.title}</h3>

                {t.date && (
                  <p className="text-sm opacity-75">{formatDate(t.date)}</p>
                )}

                <RouteStrip places={t.places} />

                {t.planned != null && (
                  <p className="text-sm">Planned cost: {t.planned} EGP (estimate)</p>
                )}

                <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row sm:justify-end">
                  <button
                    className={`${btn.gold} w-full text-center sm:w-auto`}
                    onClick={() => goNow(t.id)}
                  >
                    Go now
                  </button>

                  <Link
                    href={`/profile/${t.id}`}
                    className={`${btn.line} w-full text-center sm:w-auto`}
                  >
                    View plan
                  </Link>

                  <button
                    className={`${btn.line} w-full text-center sm:w-auto`}
                    onClick={() =>
                      window.confirm("Delete this draft?") && deleteTrip(t.id)
                    }
                  >
                    Delete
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