import Icon from "./Icons";
import GeoMap, { mapsLink } from "./GeoMap";
import { SLOT_LABEL, TRANSPORT } from "../lib/planner";

const CARD = "rounded-card bg-white p-6 shadow-card dark:bg-deep-purple";
const SLOT_ICON = { arrive: "train", breakfast: "coffee", visit: "landmark", sea: "waves", lunch: "utensils", dessert: "iceCream", leave: "house" };
const TRANSPORT_ICON = { walk: "walk", micro: "bus", taxi: "taxi" };

// عرض الخطة: بانر + شريط توزيع الفلوس + قائمة المحطات + المواصلات + الخريطة + الأزرار
export default function PlanResult({ mode, plan, budget, people, preferred, onTransport, onShuffle, onEdit, onSave, trip }) {
  const { stops, rides, transport, transportCost, places, spare, total } = plan;
  const day = mode === "daytrip";
  const title = day ? "Your Alex day" : mode === "group" ? "Your group outing" : "Your outing";
  const pct = (v) => (total ? (v / total) * 100 : 0);

  return (
    <div className="mx-auto mt-2 w-full max-w-6xl out-rise">
      {/* البانر */}
      <div className="relative flex flex-wrap items-end justify-between gap-5 overflow-hidden rounded-[28px] bg-gradient-to-br from-royal-purple to-deep-purple p-7 text-cream">
        <div className="relative z-10">
          <p className="text-xs font-extrabold tracking-[.25em] text-sunny-gold">YOUR PLAN IS READY</p>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">{title}</h2>
          <div className="mt-3 flex flex-wrap gap-2 text-sm font-bold">
            {day && <Pill icon="clock">Arrive {stops[0].time}</Pill>}
            {mode === "group" && <Pill icon="users">{people.length} people</Pill>}
            <Pill icon={TRANSPORT_ICON[transport]}>{TRANSPORT[transport].label}</Pill>
            <Pill icon="pin">{stops.length} stops</Pill>
          </div>
        </div>
        <div className="relative z-10 text-right">
          <small className="block opacity-80">{mode === "group" ? "per person" : "your budget"}</small>
          <b className="text-5xl font-extrabold text-sunny-gold sm:text-6xl">EGP {total}</b>
        </div>
        <span className="absolute -right-10 -top-14 h-56 w-56 rounded-full bg-sunny-gold/30 blur-3xl" />
      </div>

      {/* شريط توزيع الفلوس */}
      <div className={`${CARD} mt-4`}>
        <div className="mb-3 flex h-3 overflow-hidden rounded-full bg-royal-purple/10">
          <i style={{ width: `${pct(places)}%` }} className="block bg-royal-purple" />
          <i style={{ width: `${pct(transportCost)}%` }} className="block bg-alex-blue" />
          <i style={{ width: `${pct(spare)}%` }} className="block bg-sunny-gold" />
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-foreground/70">
          <Dot c="bg-royal-purple">Places EGP {places}</Dot>
          <Dot c="bg-alex-blue">Transport EGP {transportCost}</Dot>
          <Dot c="bg-sunny-gold">Spare for extras EGP {spare}</Dot>
        </div>
        {total > budget && <p className="mt-3 text-sm text-foreground/70">Tight budget: these are the cheapest options, so the total is a little above it.</p>}
        {transport !== preferred && <p className="mt-3 text-sm text-foreground/70">We switched to {TRANSPORT[transport].label} to fit your budget.</p>}
      </div>

      <div className="mt-4 grid items-start gap-5 lg:grid-cols-[7fr_5fr]">
        {/* قائمة المحطات */}
        <div className={CARD}>
          <h3 className="mb-2 text-xl font-extrabold">{day ? "Your day, in order" : "Your plan"}</h3>
          <ol className="relative">
            {stops.map((s, i) => {
              const edge = day && (s.slot === "arrive" || s.slot === "leave");
              return (
                <li key={`${s.slot}-${s.name}`} style={{ animationDelay: `${i * 0.08}s` }}
                  className={`out-rise grid items-center gap-3.5 py-2 ${day ? "grid-cols-[56px_44px_1fr]" : "grid-cols-[44px_1fr]"}`}>
                  {day && <span className="text-sm font-extrabold text-royal-purple dark:text-sunny-gold">{s.time}</span>}
                  <Dot2 gold={edge}><Icon name={SLOT_ICON[s.slot]} /></Dot2>
                  <div className="flex items-center justify-between gap-2 rounded-2xl bg-royal-purple/10 px-3.5 py-2.5 dark:bg-cream/10">
                    <div><small className="block font-semibold text-foreground/60">{SLOT_LABEL[s.slot]}</small><b className="leading-snug">{s.name}</b></div>
                    <div className="flex items-center gap-2">
                      {!edge && <span className="whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-sm font-extrabold dark:bg-deep-purple">{s.cost ? `EGP ${s.cost}` : "Free"}</span>}
                      <a href={mapsLink(s)} target="_blank" rel="noopener noreferrer" aria-label="Open in Google Maps"
                        className="grid h-9 w-9 place-items-center rounded-full bg-white text-royal-purple dark:bg-deep-purple dark:text-sunny-gold"><Icon name="pin" size={17} /></a>
                    </div>
                  </div>
                </li>
              );
            })}
            {/* المواصلات كبند أخير في الفردي والجماعي */}
            {!day && (
              <li className="grid grid-cols-[44px_1fr] items-center gap-3.5 py-2">
                <Dot2><Icon name={TRANSPORT_ICON[transport]} /></Dot2>
                <div className="flex items-center justify-between rounded-2xl bg-royal-purple/10 px-3.5 py-2.5 dark:bg-cream/10">
                  <div><small className="block font-semibold text-foreground/60">Transportation</small><b>{TRANSPORT[transport].label}</b></div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-sm font-extrabold dark:bg-deep-purple">{transportCost ? `EGP ${transportCost}` : "Free"}</span>
                </div>
              </li>
            )}
          </ol>
        </div>

        <div className="flex flex-col gap-4">
          <div className={CARD}>
            <h3 className="text-xl font-extrabold">Getting around</h3>
            <p className="text-sm text-foreground/70">{rides} {rides === 1 ? "ride" : "rides"} · {transportCost ? `EGP ${transportCost}` : "free"}</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {Object.entries(TRANSPORT).map(([key, t]) => (
                <button key={key} type="button" onClick={() => onTransport(key)}
                  className={`flex flex-col items-center gap-0.5 rounded-2xl border-[1.5px] px-1.5 py-2.5 text-sm font-bold transition active:scale-90 ${preferred === key ? "border-royal-purple bg-royal-purple text-white dark:border-sunny-gold dark:bg-sunny-gold dark:text-dark-plum" : "border-royal-purple/20 bg-royal-purple/5 dark:border-cream/20 dark:bg-cream/10"}`}>
                  <Icon name={TRANSPORT_ICON[key]} size={22} />{t.label}
                  <small className="font-semibold opacity-80">{t.fare ? `~${t.fare}/ride` : "free"}</small>
                </button>
              ))}
            </div>
          </div>

          {day && (
            <div className={CARD}>
              <h3 className="mb-3 text-xl font-extrabold">On the map</h3>
              <GeoMap stops={stops} />
              <a href={"https://www.google.com/maps/dir/" + stops.map((s) => encodeURIComponent(s.q)).join("/")}
                target="_blank" rel="noopener noreferrer"
                className="out-shine mt-3 inline-flex items-center gap-2 rounded-2xl bg-sunny-gold px-5 py-3 font-extrabold text-dark-plum">
                <Icon name="route" size={18} /> Open the whole route
              </a>
            </div>
          )}

          <div className={CARD}>
            <div className="flex flex-wrap gap-2.5">
              <button type="button" onClick={onSave} className="out-shine inline-flex items-center gap-2 rounded-2xl bg-sunny-gold px-5 py-3 font-extrabold text-dark-plum transition active:scale-95"><Icon name="bookmark" size={18} />Add Tal’aty</button>
              <button type="button" onClick={onShuffle} className="inline-flex items-center gap-2 rounded-2xl border-2 border-royal-purple px-4 py-2.5 font-extrabold text-royal-purple dark:border-sunny-gold dark:text-sunny-gold"><Icon name="shuffle" size={18} />Shuffle</button>
              <button type="button" onClick={onEdit} className="inline-flex items-center gap-2 rounded-2xl border-2 border-royal-purple px-4 py-2.5 font-extrabold text-royal-purple dark:border-sunny-gold dark:text-sunny-gold"><Icon name="pencil" size={18} />Edit</button>
            </div>
            <details className="mt-4 text-sm text-foreground/70">
              <summary className="cursor-pointer">What gets saved (for the profile page)</summary>
              <pre className="mt-2 overflow-x-auto rounded-xl bg-royal-purple/10 p-3 text-xs dark:bg-cream/10">{JSON.stringify(trip, null, 2)}</pre>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}

const Pill = ({ icon, children }) => <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1"><Icon name={icon} size={15} />{children}</span>;
const Dot = ({ c, children }) => <span className="flex items-center gap-1.5"><i className={`h-2.5 w-2.5 rounded-full ${c}`} />{children}</span>;
const Dot2 = ({ gold, children }) => (
  <span className={`relative z-10 grid h-11 w-11 place-items-center rounded-full ${gold ? "bg-sunny-gold text-dark-plum" : "bg-royal-purple text-white"}`}>{children}</span>
);
