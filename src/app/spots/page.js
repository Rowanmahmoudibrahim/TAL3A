"use client";

import { useMemo, useState } from "react";
import { spotsData } from "../../data/spotsData";
import WeatherWidget from "../../components/layout/WeatherWidget";
import SpotsMap from "../../components/map/SpotsMap";

const IMAGE_POOLS = {
  syrian: [
    "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=800&q=80"
  ],
  seafood: [
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80"
  ],
  asian: [
    "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80"
  ],
  indian: [
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80"
  ],
  burgerPizzaGrill: [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=800&q=80"
  ],
  restaurantsGeneral: [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?auto=format&fit=crop&w=800&q=80"
  ],
  cafesVaried: [
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=800&q=80"
  ],
  cinema: [
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80"
  ],
  outings: [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1507876466758-bc54f384809c?auto=format&fit=crop&w=800&q=80"
  ]
};

function detectSpotPoolKey(spot) {
  const text = [
    spot.id || "",
    spot.name || "",
    spot.nameAr || "",
    spot.category || "",
    spot.description || "",
    spot.descriptionAr || "",
    ...(spot.interests || [])
  ]
    .join(" ")
    .toLowerCase();

  if (
    spot.category === "Entertainment" ||
    text.includes("cinema") ||
    text.includes("سينما") ||
    text.includes("green plaza") ||
    text.includes("green-plaza") ||
    text.includes("vox")
  ) {
    return "cinema";
  }

  if (
    text.includes("syrian") ||
    text.includes("سوري") ||
    text.includes("shawarma") ||
    text.includes("شاورما") ||
    text.includes("levant")
  ) {
    return "syrian";
  }

  if (
    text.includes("seafood") ||
    text.includes("fish") ||
    text.includes("سمك") ||
    text.includes("بحر") ||
    text.includes("shrimp") ||
    text.includes("جمبري")
  ) {
    return "seafood";
  }

  if (
    text.includes("chinese") ||
    text.includes("japanese") ||
    text.includes("korean") ||
    text.includes("asian") ||
    text.includes("sushi") ||
    text.includes("ramen") ||
    text.includes("noodle") ||
    text.includes("صيني") ||
    text.includes("ياباني") ||
    text.includes("كوري") ||
    text.includes("سوشي") ||
    text.includes("آسيوي")
  ) {
    return "asian";
  }

  if (
    text.includes("indian") ||
    text.includes("curry") ||
    text.includes("naan") ||
    text.includes("biryani") ||
    text.includes("هندي") ||
    text.includes("كاري")
  ) {
    return "indian";
  }

  if (
    text.includes("burger") ||
    text.includes("pizza") ||
    text.includes("grill") ||
    text.includes("kebab") ||
    text.includes("hawawshi") ||
    text.includes("foul") ||
    text.includes("falafel") ||
    text.includes("برجر") ||
    text.includes("بيتزا") ||
    text.includes("مشويات") ||
    text.includes("فول") ||
    text.includes("طعمية")
  ) {
    return "burgerPizzaGrill";
  }

  if (
    spot.category === "Cafes" ||
    text.includes("cafe") ||
    text.includes("coffee") ||
    text.includes("dessert") ||
    text.includes("pastry") ||
    text.includes("bakery") ||
    text.includes("كافيه") ||
    text.includes("قهوة") ||
    text.includes("حلويات")
  ) {
    return "cafesVaried";
  }

  if (
    spot.category === "Culture" ||
    spot.category === "Historical" ||
    text.includes("corniche") ||
    text.includes("beach") ||
    text.includes("museum") ||
    text.includes("library") ||
    text.includes("كورنيش") ||
    text.includes("بحر") ||
    text.includes("متحف")
  ) {
    return "outings";
  }

  return "restaurantsGeneral";
}

const SPOT_IMAGE_MAP = new Map();
const poolCounters = {
  syrian: 0,
  seafood: 0,
  asian: 0,
  indian: 0,
  burgerPizzaGrill: 0,
  restaurantsGeneral: 0,
  cafesVaried: 0,
  cinema: 0,
  outings: 0
};

(spotsData || []).forEach((spot, idx) => {
  const key = detectSpotPoolKey(spot);
  const pool = IMAGE_POOLS[key];
  const chosen = pool[poolCounters[key] % pool.length];
  poolCounters[key] += 1;
  SPOT_IMAGE_MAP.set(spot.id || idx, chosen);
});

const getRealisticPlaceImage = (spot, fallbackSeed = 0) => {
  if (spot.image && spot.image.trim() !== "") return spot.image;
  const mapped = SPOT_IMAGE_MAP.get(spot.id);
  if (mapped) return mapped;
  const key = detectSpotPoolKey(spot);
  const pool = IMAGE_POOLS[key];
  return pool[Math.abs(fallbackSeed) % pool.length];
};

const getSafeBackupImage = (spot, fallbackSeed = 0) => {
  const key = detectSpotPoolKey(spot);
  const pool = IMAGE_POOLS[key];
  return (
    pool[(Math.abs(fallbackSeed) + 1) % pool.length] ||
    IMAGE_POOLS.restaurantsGeneral[0]
  );
};

const categories = [
  { id: "All", en: "All Places", ar: "كل الأماكن", icon: "✦" },
  { id: "Cafes", en: "Cafes", ar: "كافيهات", icon: "☕" },
  { id: "Restaurants", en: "Restaurants", ar: "مطاعم", icon: "🍽️" },
  { id: "Culture", en: "Culture", ar: "ثقافة", icon: "📚" },
  { id: "Historical", en: "Museums & History", ar: "متاحف وآثار", icon: "🏛️" }
];

const labels = {
  en: {
    explore: "ALEXANDRIA, YOUR WAY",
    title: "Find your next",
    accent: "favorite place.",
    subtitle: "From a quiet coffee break to a cultural adventure. Discover places across Alexandria that match your budget and mood.",
    search: "Search by place, area or category...",
    categories: "EXPLORE BY CATEGORY",
    budgetOption: "Budget",
    moderate: "Moderate",
    premium: "Premium",
    indoor: "Indoor",
    outdoor: "Outdoor",
    results: "Places to discover",
    average: "Estimated spend per person",
    adult: "Adult",
    student: "Student",
    exploreButton: "View details",
    details: "About this place",
    location: "Location",
    opening: "Opening hours",
    menu: "Menu & prices",
    noMenu: "No published menu available.",
    noPrices: "No published prices available.",
    source: "Official information",
    viewMenu: "View full menu",
    directions: "Get directions",
    calculated: "Calculated from published menu items",
    ticket: "Official admission price",
    estimated: "Estimated example order",
    service: "Additional charges may apply.",
    verified: "Information checked",
    close: "Close",
    clear: "Show all places",
    empty: "No places found",
    emptyText: "Try selecting another category.",
    language: "عربي",
    footer: "Discover Alexandria. Make every outing count.",
    person: "per person",
    allResults: "Explore Alexandria",
    prev: "Previous",
    next: "Next"
  },
  ar: {
    explore: "الإسكندرية بطريقتك",
    title: "اكتشفي مكانك",
    accent: "المفضل القادم.",
    subtitle: "من قعدة قهوة هادية لمغامرة ثقافية. اكتشفي أماكن الإسكندرية حسب ميزانيتك ومودك.",
    search: "ابحثي باسم المكان أو المنطقة أو النوع...",
    categories: "اكتشفي حسب نوع المكان",
    budgetOption: "اقتصادي",
    moderate: "متوسط",
    premium: "مرتفع",
    indoor: "داخلي",
    outdoor: "خارجي",
    results: "أماكن تستحق الاكتشاف",
    average: "التكلفة المتوقعة للفرد",
    adult: "بالغ",
    student: "طالب",
    exploreButton: "تفاصيل المكان",
    details: "عن المكان",
    location: "الموقع",
    opening: "مواعيد العمل",
    menu: "المنيو والأسعار",
    noMenu: "لا يوجد منيو منشور حالياً.",
    noPrices: "لا توجد أسعار منشورة حالياً.",
    source: "المعلومات الرسمية",
    viewMenu: "عرض المنيو الكامل",
    directions: "الاتجاهات",
    calculated: "محسوب من أسعار الأصناف المنشورة",
    ticket: "سعر التذكرة الرسمي",
    estimated: "مثال لطلب متوقع",
    service: "قد تُضاف رسوم أخرى.",
    verified: "تاريخ مراجعة المعلومات",
    close: "إغلاق",
    clear: "عرض كل الأماكن",
    empty: "ملقيناش أماكن",
    emptyText: "جربي تختاري تصنيف تاني.",
    language: "English",
    footer: "اكتشفي إسكندرية وخلي كل خروجة ليها حكاية.",
    person: "للفرد",
    allResults: "اكتشفي الإسكندرية",
    prev: "السابق",
    next: "التالي"
  }
};

function money(value) {
  return (
    Number(value).toLocaleString("en-US", {
      maximumFractionDigits: 2
    }) + " EGP"
  );
}

export default function SpotsPage() {
  const [language, setLanguage] = useState("en");
  const [dark, setDark] = useState(false);
  const [category, setCategory] = useState("All");
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [selectedSpotIndex, setSelectedSpotIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 9;
  const ar = language === "ar";
  const t = labels[language];

  const filteredSpots = useMemo(() => {
    return spotsData.filter(
      (spot) => category === "All" || spot.category === category
    );
  }, [category]);

  const totalPages = Math.max(1, Math.ceil(filteredSpots.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedSpots = filteredSpots.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  function getBudgetLabel(value) {
    if (value === "budget") return t.budgetOption;
    if (value === "moderate") return t.moderate;
    return t.premium;
  }

  function getSpotName(spot) {
    return ar ? spot.nameAr : spot.name;
  }

  function getSpotCategory(spot) {
    return ar ? spot.categoryAr : spot.category;
  }

  function getAverageLabel(spot) {
    return ar ? spot.averageCostLabelAr : spot.averageCostLabel;
  }

  function getAverageNote(spot) {
    return ar ? spot.averageCostNoteAr : spot.averageCostNote;
  }

  function getDescription(spot) {
    return ar ? spot.descriptionAr : spot.description;
  }

  function getOpening(spot) {
    return ar ? spot.openingHoursAr : spot.openingHours;
  }

  function getMenuItemName(item) {
    return ar ? item.nameAr : item.name;
  }

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${
        dark ? "bg-dark-plum text-cream" : "bg-cream text-dark-plum"
      }`}
    >
      <section className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:space-y-12 sm:px-5 sm:py-12 lg:px-8">
        <WeatherWidget />
        <SpotsMap spots={spotsData} />
      </section>

      <section id="places" className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-14 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-black tracking-widest text-royal-purple">
            {t.categories}
          </p>
          <h2 className="mt-3 text-2xl font-black sm:text-4xl">{t.results}</h2>
        </div>

        <div className="mb-10 flex gap-3 overflow-x-auto pb-3">
          {categories.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCategory(item.id);
                setCurrentPage(1);
              }}
              className={`flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition ${
                category === item.id
                  ? "bg-royal-purple text-white shadow-lg"
                  : dark
                  ? "border border-cream/10 bg-deep-purple hover:border-royal-purple"
                  : "border border-deep-purple/10 bg-white hover:border-royal-purple"
              }`}
            >
              <span>{item.icon}</span>
              {ar ? item.ar : item.en}
            </button>
          ))}
        </div>

        {paginatedSpots.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              {paginatedSpots.map((spot, index) => {
                const uniqueIdx = (safePage - 1) * itemsPerPage + index;
                return (
                  <article
                    key={spot.id}
                    className={`group overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-2 hover:shadow-card ${
                      dark
                        ? "border-cream/10 bg-deep-purple/70"
                        : "border-deep-purple/10 bg-white shadow-sm"
                    }`}
                  >
                    <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-royal-purple/20 via-alex-blue/20 to-sunny-gold/30 sm:h-56">
                      <img
                        src={getRealisticPlaceImage(spot, uniqueIdx)}
                        alt={getSpotName(spot)}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = getSafeBackupImage(spot, uniqueIdx);
                        }}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-black tracking-wider text-royal-purple">
                            {getSpotCategory(spot)}
                          </p>
                          <h3 className="mt-1 text-lg font-black sm:text-xl">
                            {getSpotName(spot)}
                          </h3>
                        </div>

                        <span className="shrink-0 rounded-lg bg-sunny-gold/20 px-2 py-1 text-[10px] font-black text-dark-plum dark:text-sunny-gold">
                          {getBudgetLabel(spot.budget)}
                        </span>
                      </div>

                      <p className="mt-4 line-clamp-2 min-h-12 text-sm leading-6 opacity-65">
                        {getDescription(spot)}
                      </p>

                      <div className="mt-5 rounded-2xl bg-royal-purple/10 p-4">
                        <p className="text-[10px] font-bold opacity-60">
                          {t.average}
                        </p>
                        <p className="mt-2 text-2xl font-black text-royal-purple">
                          {money(spot.averageCost)}
                        </p>
                        <p className="mt-1 text-[10px] leading-5 opacity-65">
                          {getAverageLabel(spot)}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3">
                        <span className="text-xs opacity-55">
                          {spot.indoor ? "🏠 " + t.indoor : "🌿 " + t.outdoor}
                        </span>

                        <button
                          onClick={() => {
                            setSelectedSpot(spot);
                            setSelectedSpotIndex(uniqueIdx);
                          }}
                          className="rounded-xl bg-royal-purple px-4 py-3 text-xs font-bold text-white transition hover:bg-deep-purple"
                        >
                          {t.exploreButton} →
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                <button
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    document.getElementById("places")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  disabled={safePage === 1}
                  className="rounded-xl border border-royal-purple/30 px-4 py-2.5 text-xs font-bold transition hover:bg-royal-purple hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {ar ? "→ " + t.prev : "← " + t.prev}
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => {
                      setCurrentPage(page);
                      document.getElementById("places")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`h-10 w-10 rounded-xl text-xs font-black transition ${
                      safePage === page
                        ? "bg-royal-purple text-white shadow-md"
                        : dark
                        ? "border border-cream/10 bg-deep-purple hover:border-royal-purple"
                        : "border border-deep-purple/10 bg-white hover:border-royal-purple"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    document.getElementById("places")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  disabled={safePage === totalPages}
                  className="rounded-xl border border-royal-purple/30 px-4 py-2.5 text-xs font-bold transition hover:bg-royal-purple hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {ar ? t.next + " ←" : t.next + " →"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-royal-purple/40 px-5 py-20 text-center">
            <span className="text-5xl">🔎</span>
            <h3 className="mt-5 text-2xl font-black">{t.empty}</h3>
            <p className="mt-3 text-sm opacity-60">{t.emptyText}</p>
            <button
              onClick={() => {
                setCategory("All");
                setCurrentPage(1);
              }}
              className="mt-6 rounded-xl bg-royal-purple px-6 py-3 text-sm font-bold text-white"
            >
              {t.clear}
            </button>
          </div>
        )}
      </section>

      {selectedSpot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-dark-plum/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedSpot(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className={`my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-2xl ${
              dark ? "bg-deep-purple text-cream" : "bg-cream text-dark-plum"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-royal-purple/20 to-sunny-gold/30 sm:h-56">
              <img
                src={getRealisticPlaceImage(selectedSpot, selectedSpotIndex)}
                alt={getSpotName(selectedSpot)}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = getSafeBackupImage(selectedSpot, selectedSpotIndex);
                }}
                className="h-full w-full object-cover"
              />

              <button
                onClick={() => setSelectedSpot(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl text-dark-plum shadow"
              >
                ×
              </button>
            </div>

            <div className="p-5 sm:p-8">
              <p className="text-xs font-black tracking-widest text-royal-purple">
                {getSpotCategory(selectedSpot)}
              </p>

              <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                {getSpotName(selectedSpot)}
              </h2>

              <p className="mt-4 text-sm leading-7 opacity-70">
                {getDescription(selectedSpot)}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-royal-purple/10 p-4">
                  <p className="text-xs opacity-60">{t.average}</p>
                  <p className="mt-2 text-2xl font-black text-royal-purple">
                    {money(selectedSpot.averageCost)}
                  </p>
                  <p className="mt-2 text-xs leading-5 opacity-65">
                    {getAverageLabel(selectedSpot)}
                  </p>
                </div>

                <div className="rounded-2xl bg-sunny-gold/15 p-4">
                  <p className="text-xs opacity-60">{t.opening}</p>
                  <p className="mt-2 text-sm font-bold leading-6">
                    {getOpening(selectedSpot)}
                  </p>
                </div>
              </div>

              {selectedSpot.ticketPrices && (
                <div className="mt-6 rounded-2xl border border-royal-purple/20 p-4">
                  <h3 className="font-black">{t.ticket}</h3>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedSpot.ticketPrices.egyptianStudent !== undefined && (
                      <div>
                        <p className="text-xs opacity-60">{t.student}</p>
                        <p className="mt-1 text-xl font-black text-royal-purple">
                          {money(selectedSpot.ticketPrices.egyptianStudent)}
                        </p>
                      </div>
                    )}
                    {selectedSpot.ticketPrices.egyptianAdult !== undefined && (
                      <div>
                        <p className="text-xs opacity-60">{t.adult}</p>
                        <p className="mt-1 text-xl font-black text-royal-purple">
                          {money(selectedSpot.ticketPrices.egyptianAdult)}
                        </p>
                      </div>
                    )}
                    {selectedSpot.ticketPrices.inclusiveStudent !== undefined && (
                      <div>
                        <p className="text-xs opacity-60">
                          {ar ? "الطالب - التذكرة الشاملة" : "Student - Inclusive"}
                        </p>
                        <p className="mt-1 text-xl font-black text-royal-purple">
                          {money(selectedSpot.ticketPrices.inclusiveStudent)}
                        </p>
                      </div>
                    )}
                    {selectedSpot.ticketPrices.inclusiveAdult !== undefined && (
                      <div>
                        <p className="text-xs opacity-60">
                          {ar ? "البالغ - التذكرة الشاملة" : "Adult - Inclusive"}
                        </p>
                        <p className="mt-1 text-xl font-black text-royal-purple">
                          {money(selectedSpot.ticketPrices.inclusiveAdult)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {selectedSpot.menu && (
                <div className="mt-6">
                  <h3 className="font-black">{t.menu}</h3>
                  {selectedSpot.menu.length > 0 ? (
                    <div className="mt-4 overflow-hidden rounded-2xl border border-royal-purple/15">
                      {selectedSpot.menu.map((item, index) => (
                        <div
                          key={item.name}
                          className={`flex items-center justify-between gap-4 p-4 ${
                            index % 2 === 0
                              ? dark
                                ? "bg-dark-plum/40"
                                : "bg-white/70"
                              : ""
                          }`}
                        >
                          <div>
                            <p className="text-sm font-bold">
                              {getMenuItemName(item)}
                            </p>
                            <p className="mt-1 text-[10px] opacity-50">
                              {item.category}
                            </p>
                          </div>
                          <p className="shrink-0 font-black text-royal-purple">
                            {money(item.price)}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-sm opacity-60">{t.noMenu}</p>
                  )}
                </div>
              )}

              <div className="mt-6 rounded-2xl bg-sunny-gold/15 p-4">
                <p className="text-sm font-black">{t.estimated}</p>
                <p className="mt-2 text-sm leading-6">
                  {getAverageNote(selectedSpot)}
                </p>
                <p className="mt-3 text-[10px] opacity-60">
                  {t.verified}: {selectedSpot.verifiedOn}
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={selectedSpot.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 rounded-xl bg-royal-purple px-5 py-4 text-center text-sm font-bold text-white hover:bg-deep-purple"
                >
                  📍 {t.directions}
                </a>

                {selectedSpot.menuUrl && (
                  <a
                    href={selectedSpot.menuUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 rounded-xl border border-royal-purple px-5 py-4 text-center text-sm font-bold text-royal-purple"
                  >
                    {t.viewMenu}
                  </a>
                )}
              </div>

              <div className="mt-4 text-center">
                <a
                  href={selectedSpot.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-royal-purple underline"
                >
                  {t.source} ↗
                </a>
              </div>

              <button
                onClick={() => setSelectedSpot(null)}
                className="mt-5 w-full rounded-xl border border-royal-purple/20 px-5 py-3 text-sm font-bold"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-16 border-t border-deep-purple/10 bg-deep-purple px-5 py-10 text-center text-white">
        <p className="text-2xl font-black">
          TAL3A<span className="text-sunny-gold">.</span>
        </p>
        <p className="mt-3 text-sm text-white/65">{t.footer}</p>
        <p className="mt-6 text-[10px] text-white/40">
          © 2026 TAL3A · Alexandria, Egypt
        </p>
      </footer>
    </main>
  );
}