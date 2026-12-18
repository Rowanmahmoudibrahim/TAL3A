"use client";
import { Link, useRouter } from "@/i18n/navigation";
import { useTal3aData, updateTrip, deleteTrip } from "./data";
import { Page, Loading, Back, Photo, Title, Empty, TYPES, card, btn, accent } from "./ui";

export default function Drafts() {
  const data = useTal3aData();
  const router = useRouter();
  if (!data) return <Loading />;
  const drafts = data.trips.filter((t) => t.status === "draft");
  const goNow = (id) => { updateTrip(id, (t) => ({ ...t, status: "active" })); router.push(`/profile/${id}`); };
  return (
    <Page>
      <Back />
      <Title en="Drafts" />
      <p className="mt-1 text-sm opacity-75">Plans you saved from the Outing page, waiting for you to go.</p>
      {!drafts.length ? (
        <Empty icon="📝" title="No drafts yet" text="Plan an outing and press “Save as Draft” to keep it here." href="/outing" action="Plan an Outing" />
      ) : (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {drafts.map((t) => (
            <li key={t.id} className={`${card} flex flex-col overflow-hidden`}>
              <Photo src={t.image} alt={t.title} className="h-40 w-full" />
              <div className="flex flex-1 flex-col gap-2 p-4">
                <span className={`text-xs font-bold ${accent}`}>{TYPES[t.type] ?? "Outing"}</span>
                <h3 className="text-lg">{t.title}</h3>
                <p className="text-sm">{t.placeCount} {t.placeCount === 1 ? "place" : "places"}{t.planned != null && ` • Planned cost: ${t.planned} EGP (estimate)`}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  <button className={btn.gold} onClick={() => goNow(t.id)}>▶ Go now</button>
                  <Link href={`/profile/${t.id}`} className={btn.line}>View plan</Link>
                  <button className={btn.line} onClick={() => window.confirm("Delete this draft?") && deleteTrip(t.id)}>Delete</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
