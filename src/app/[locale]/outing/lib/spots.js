// ملف الربط: بياخد أماكن المشروع الحقيقية (src/data/spotsData.js) ويحوّلها لشكل الخطة.
// لو القسم ملوش أماكن في الملف الحقيقي بنستخدم البيانات التجريبية له.
// لما تشوفي أسماء الحقول الحقيقية عدّلي FIELD و CATEGORY_TO_SLOTS هنا بس.
// لو ملف الأماكن بيعمل export default بدل الاسم، غيّري السطر ده لـ: import spotsData from "../../../data/spotsData";

import { spotsData } from "@/data/spotsData";
import { sampleSpots } from "../data/sampleSpots";

// أسماء الحقول المحتملة في ملف الأماكن (بنجرّب بالترتيب)
const FIELD = {
  name: ["name", "title"],
  cost: ["averageCost", "avgPrice", "averagePrice", "price"],
  lat: ["latitude", "lat"],
  lng: ["longitude", "lng", "lon"],
  category: ["category", "type"],
};

// كل نوع مكان بيدخل أنهي مراحل في اليوم
const CATEGORY_TO_SLOTS = {
  restaurant: ["lunch"],
  food: ["lunch", "breakfast"],
  cafe: ["breakfast", "dessert"],
  dessert: ["dessert"],
  museum: ["visit"],
  historical: ["visit"],
  historic: ["visit"],
  garden: ["visit", "sea"],
  beach: ["sea"],
  culture: ["visit", "sea"], // ممشى/كورنيش/مكتبة (الحقيقي: Culture)
  // Entertainment (سينمات) مقصودة مش في القايمة
};

const pick = (obj, keys) => {
  for (const k of keys) if (obj?.[k] !== undefined) return obj[k];
  return undefined;
};

export function getSpots() {
  const list = spotsData || [];
  const grouped = { breakfast: [], visit: [], sea: [], lunch: [], dessert: [] };

  list.forEach((item) => {
    const name = pick(item, FIELD.name);
    const cost = Number(pick(item, FIELD.cost));
    const category = String(pick(item, FIELD.category) || "").toLowerCase();
    if (!name || Number.isNaN(cost)) return;
    const spot = {
      name,
      cost,
      lat: Number(pick(item, FIELD.lat)) || null,
      lng: Number(pick(item, FIELD.lng)) || null,
      q: item.nameAr ? `${name} ${item.nameAr} Alexandria` : `${name} Alexandria`,
    };
    const key = Object.keys(CATEGORY_TO_SLOTS).find((k) => category.includes(k));
    (CATEGORY_TO_SLOTS[key] || []).forEach((slot) => grouped[slot].push(spot));
  });

  // أي مرحلة فاضية نكمّلها بالبيانات التجريبية
  Object.keys(grouped).forEach((slot) => {
    if (grouped[slot].length === 0) grouped[slot] = sampleSpots[slot];
  });
  return grouped;
}
