// منطق الخطة: بيختار مكان لكل مرحلة + المواصلات، والإجمالي = ميزانية اليوزر بالظبط
// (الفرق الصغير بيتحط في "spare" للمصاريف الإضافية).

export const SLOT_LABEL = {
  arrive: "Arrive", breakfast: "Breakfast", visit: "Explore",
  sea: "By the sea", lunch: "Lunch", dessert: "Dessert", leave: "Head home",
};

// أسعار تقديرية للمشوار الواحد (عدّليها لما تتأكدي من الأسعار)
export const TRANSPORT = {
  walk: { label: "Walk", fare: 0 },
  micro: { label: "Microbus", fare: 8 },
  taxi: { label: "Taxi / ride app", fare: 60 },
};
const ORDER = ["walk", "micro", "taxi"];

const DURATION = { breakfast: 60, visit: 90, sea: 90, lunch: 90, dessert: 60 };
export const STATION = {
  name: "Misr Railway Station", cost: 0, lat: 31.1931, lng: 29.9062,
  q: "Misr Railway Station Alexandria",
};

export const formatTime = (m) =>
  String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(Math.round(m % 60)).padStart(2, "0");

// مراحل اليوم حسب وقت الوصول (يوم صد رد)
export function slotsFor(mode, start) {
  if (mode !== "daytrip") return ["visit", "lunch", "dessert"];
  if (start < 11) return ["breakfast", "visit", "lunch", "sea", "dessert"];
  if (start < 14) return ["visit", "lunch", "sea", "dessert"];
  if (start < 17) return ["visit", "sea", "dessert"];
  return ["sea", "dessert"];
}

export function buildPlan({ mode, budget, start, transport, seed, spots }) {
  const day = mode === "daytrip";
  const slots = slotsFor(mode, start);
  const rides = day ? slots.length + 1 : slots.length - 1;
  const allowed = ORDER.slice(0, ORDER.indexOf(transport) + 1);
  const lists = slots.map((s) => spots[s]);

  // نجرّب كل التوليفات الممكنة (الأماكن × المواصلات)
  const all = [];
  const walk = (i, picks, sum) => {
    if (i === lists.length) {
      allowed.forEach((t) => {
        const total = sum + rides * TRANSPORT[t].fare;
        const ok = total <= budget;
        // أفضل توليفة: داخل الميزانية، بأعلى مواصلات، وأقرب مجموع للميزانية
        all.push({ picks, t, total, ok, score: ok ? (ORDER.indexOf(t) + 1) * 1e9 + total : -total });
      });
      return;
    }
    lists[i].forEach((p) => walk(i + 1, [...picks, p], sum + p.cost));
  };
  walk(0, [], 0);
  all.sort((a, b) => b.score - a.score);

  const feasible = all.filter((x) => x.ok).length;
  const best = all[feasible ? seed % Math.min(feasible, 4) : 0]; // seed بيغيّر التوليفة (Shuffle)

  let t = Math.round(start * 60);
  const make = (slot, item, minutes) => ({ slot, ...item, time: formatTime(minutes) });
  const stops = [];
  if (day) stops.push(make("arrive", STATION, t));
  best.picks.forEach((p, i) => {
    if (day) t += 20;
    stops.push(make(slots[i], p, t));
    t += day ? DURATION[slots[i]] : 90;
  });
  if (day) stops.push(make("leave", STATION, t + 20));

  const places = best.picks.reduce((a, p) => a + p.cost, 0);
  const transportCost = rides * TRANSPORT[best.t].fare;
  return {
    stops, rides, transport: best.t, transportCost, places,
    spare: Math.max(0, budget - best.total),
    total: Math.max(budget, best.total),
  };
}
