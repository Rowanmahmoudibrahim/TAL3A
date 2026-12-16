
"use client";

import { useMemo, useState } from "react";
import { spotsData } from "../../data/spotsData";
import WeatherWidget from "../../components/layout/WeatherWidget";
import SpotsMap from "../../components/map/SpotsMap";

const LAST_RESORT_IMAGE =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80";

const FALLBACKS = {
  iceCream: [
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=800&q=80"
  ],
  streetFood: [
    "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
  ],
  hotDrinks: [
    "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80"
  ],
  juices: [
    "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80"
  ],
  cafes: [
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80"
  ],
  restaurants: [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
  ],
  cinema: [
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80"
  ],
  outings: [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80"
  ]
};

function fallbackImage(spot, seed = 0) {
  const text = `${spot.id || ""} ${spot.name || ""} ${spot.nameAr || ""} ${spot.categoryAr || ""} ${(spot.interests || []).join(" ")}`.toLowerCase();

  let key = "restaurants";

  if (
    text.includes("gelat") ||
    text.includes("ice") ||
    text.includes("azza") ||
    text.includes("جيلاتي") ||
    text.includes("آيس")
  ) {
    key = "iceCream";
  } else if (
    text.includes("kebda") ||
    text.includes("falah") ||
    text.includes("amin") ||
    text.includes("كبدة") ||
    text.includes("حواوشي")
  ) {
    key = "streetFood";
  } else if (
    text.includes("chocolate") ||
    text.includes("coffee") ||
    text.includes("farouk") ||
    text.includes("قهوة") ||
    text.includes("هوت")
  ) {
    key = "hotDrinks";
  } else if (
    text.includes("juice") ||
    text.includes("makkah") ||
    text.includes("عصير")
  ) {
    key = "juices";
  } else if (spot.category === "Cafes") {
    key = "cafes";
  } else if (spot.category === "Entertainment") {
    key = "cinema";
  } else if (
    spot.category === "Culture" ||
    spot.category === "Historical"
  ) {
    key = "outings";
  }

  const pool = FALLBACKS[key];
  return pool[Math.abs(seed) % pool.length];
}

function handleSpotImageError(e, spot, seed) {
  const img = e.currentTarget;

  if (!img.dataset.fallbackDone) {
    img.dataset.fallbackDone = "true";
    img.src = fallbackImage(spot, seed);
  } else if (!img.dataset.lastResortDone) {
    img.dataset.lastResortDone = "true";
    img.src = LAST_RESORT_IMAGE;
  } else {
    img.onerror = null;
  }
}

const categories = [
  { id: "All", en: "All Places", ar: "كل الأماكن", icon: "✦" },
  { id: "Cafes", en: "Cafes", ar: "كافيهات", icon: "☕" },
  { id: "Restaurants", en: "Restaurants", ar: "مطاعم", icon: "🍽️" },
  { id: "Entertainment", en: "Cinemas", ar: "سينمات", icon: "🎬" },
  { id: "Culture", en: "Culture & Walks", ar: "ثقافة وتمشية", icon: "📚" },
  { id: "Historical", en: "Museums & History", ar: "متاحف وآثار", icon: "🏛️" }
];

const labels = {
  en: {
    categories: "EXPLORE BY CATEGORY",
    budgetOption: "Budget",
    moderate: "Moderate",
    premium: "Premium",
    indoor: "Indoor",
    outdoor: "Outdoor",
    results: "Places to discover",
    search: "Search by place, area or category...",
    average: "Estimated spend per person",
    adult: "Adult",
    student: "Student",
    exploreButton: "View details",
    opening: "Opening hours",
    menu: "Menu & prices",
    noMenu: "No published menu available.",
    source: "Official information",
    viewMenu: "View full menu",
    directions: "Get directions",
    ticket: "Official admission price",
    estimated: "Estimated example order",
    verified: "Information checked",
    close: "Close",
    clear: "Show all places",
    empty: "No places found",
    emptyText: "Try another category, budget or search word.",
    language: "عربي",
    footer: "Discover Alexandria. Make every outing count.",
    prev: "Previous",
    next: "Next"
  },
  ar: {
    categories: "اكتشفي حسب نوع المكان",
    budgetOption: "اقتصادي",
    moderate: "متوسط",
    premium: "مرتفع",
    indoor: "داخلي",
    outdoor: "خارجي",
    results: "أماكن تستحق الاكتشاف",
    search: "ابحثي باسم المكان أو المنطقة أو النوع...",
    average: "التكلفة المتوقعة للفرد",
    adult: "بالغ",
    student: "طالب",
    exploreButton: "تفاصيل المكان",
    opening: "مواعيد العمل",
    menu: "المنيو والأسعار",
    noMenu: "لا يوجد منيو منشور حالياً.",
    source: "المعلومات الرسمية",
    viewMenu: "عرض المنيو الكامل",
    directions: "الاتجاهات",
    ticket: "سعر التذكرة الرسمي",
    estimated: "مثال لطلب متوقع",
    verified: "تاريخ مراجعة المعلومات",
    close: "إغلاق",
    clear: "عرض كل الأماكن",
    empty: "ملقيناش أماكن",
    emptyText: "جربي تصنيف أو ميزانية أو كلمة بحث تانية.",
    language: "English",
    footer: "اكتشفي إسكندرية وخلي كل خروجة ليها حكاية.",
    prev: "السابق",
    next: "التالي"
  }
};

function money(value) {
  if (!value) return "—";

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
  const [quickOnly, setQuickOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [selectedSpotIndex, setSelectedSpotIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 9;
  const ar = language === "ar";
  const t = labels[language];

  const handleCategoryClick = (catId) => {
    setCategory(catId);
    setQuickOnly(false);
    setCurrentPage(1);
  };

  const handleQuickPicksToggle = () => {
    setQuickOnly((prev) => {
      const nextState = !prev;

      if (nextState) {
        setCategory("All");
      }

      return nextState;
    });

    setCurrentPage(1);
  };

  const filteredSpots = useMemo(() => {
    const q = query.trim().toLowerCase();

    return spotsData.filter((spot) => {
      if (quickOnly) {
        const cost = Number(spot.averageCost);

        if (cost > 50) return false;

        const isUnder50 = cost > 0 && cost <= 50;
        const isMarkedQuick = spot.quickPick === true;

        if (!isUnder50 && !isMarkedQuick) return false;
      } else if (
        category !== "All" &&
        spot.category !== category
      ) {
        return false;
      }

      if (q) {
        const text = [
          spot.name,
          spot.nameAr,
          spot.district,
          spot.districtAr,
          spot.category,
          spot.categoryAr
        ]
          .join(" ")
          .toLowerCase();

        if (!text.includes(q)) return false;
      }

      return true;
    });
  }, [category, quickOnly, query]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSpots.length / itemsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedSpots = filteredSpots.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const getBudgetLabel = (v) =>
    v === "budget"
      ? t.budgetOption
      : v === "moderate"
      ? t.moderate
      : t.premium;

  const getSpotName = (s) => (ar ? s.nameAr : s.name);
  const getSpotCategory = (s) => (ar ? s.categoryAr : s.category);
  const getAverageLabel = (s) =>
    ar ? s.averageCostLabelAr : s.averageCostLabel;
  const getAverageNote = (s) =>
    ar ? s.averageCostNoteAr : s.averageCostNote;
  const getDescription = (s) =>
    ar ? s.descriptionAr : s.description;
  const getOpening = (s) =>
    ar ? s.openingHoursAr : s.openingHours;
  const getMenuItemName = (i) => (ar ? i.nameAr : i.name);

  const scrollToPlaces = () =>
    document.getElementById("places")?.scrollIntoView({
      behavior: "smooth"
    });

  const chipClass = (active) =>
    `flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all duration-200 cursor-pointer select-none ${
      active
        ? "bg-royal-purple text-white shadow-lg scale-105 border border-royal-purple"
        : dark
        ? "border border-cream/10 bg-deep-purple hover:border-royal-purple text-cream hover:bg-royal-purple/20"
        : "border border-deep-purple/10 bg-white hover:border-royal-purple text-dark-plum hover:bg-royal-purple/10"
    }`;

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${
        dark
          ? "bg-dark-plum text-cream"
          : "bg-cream text-dark-plum"
      }`}
    >

      {/* ================= PLACES SECTION ================= */}

      <section
        id="places"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-14 lg:px-8"
      >
        <div className="mb-8">
          <p className="text-xs font-black tracking-widest text-royal-purple">
            {t.categories}
          </p>

          <h2 className="mt-3 text-2xl font-black sm:text-4xl">
            {t.results}
          </h2>
        </div>

        {/* Search */}
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCurrentPage(1);
          }}
          placeholder={t.search}
          className={`mb-6 w-full rounded-2xl border px-5 py-4 text-sm outline-none focus:border-royal-purple ${
            dark
              ? "border-cream/10 bg-deep-purple text-cream placeholder:text-cream/40"
              : "border-deep-purple/10 bg-white text-dark-plum"
          }`}
        />

        {/* Categories */}
        <div className="mb-10 flex gap-3 overflow-x-auto pb-3">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleCategoryClick(item.id)}
              className={chipClass(
                category === item.id && !quickOnly
              )}
            >
              <span>{item.icon}</span>
              {ar ? item.ar : item.en}
            </button>
          ))}

          <button
            type="button"
            onClick={handleQuickPicksToggle}
            className={chipClass(quickOnly)}
          >
            <span>⚡</span>
            {ar ? "خطفة" : "Quick Picks"}
          </button>
        </div>

        {/* Places Grid */}
        {paginatedSpots.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              {paginatedSpots.map((spot, index) => {
                const uniqueIdx =
                  (safePage - 1) * itemsPerPage + index;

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
                        src={
                          spot.image ||
                          fallbackImage(spot, uniqueIdx)
                        }
                        alt={getSpotName(spot)}
                        loading="lazy"
                        onError={(e) =>
                          handleSpotImageError(e, spot, uniqueIdx)
                        }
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

                        <span className="shrink-0 rounded-lg bg-sunny-gold/20 px-2 py-1 text-[10px] font-black">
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
                          {spot.indoor
                            ? "🏠 " + t.indoor
                            : "🌿 " + t.outdoor}
                        </span>

                        <button
                          type="button"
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

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    scrollToPlaces();
                  }}
                  disabled={safePage === 1}
                  className="rounded-xl border border-royal-purple/30 px-4 py-2.5 text-xs font-bold transition hover:bg-royal-purple hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {ar ? "→ " + t.prev : "← " + t.prev}
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, i) => i + 1
                ).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => {
                      setCurrentPage(page);
                      scrollToPlaces();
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
                  type="button"
                  onClick={() => {
                    setCurrentPage((p) =>
                      Math.min(totalPages, p + 1)
                    );
                    scrollToPlaces();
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

            <h3 className="mt-5 text-2xl font-black">
              {t.empty}
            </h3>

            <p className="mt-3 text-sm opacity-60">
              {t.emptyText}
            </p>

            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuickOnly(false);
                setQuery("");
                setCurrentPage(1);
              }}
              className="mt-6 rounded-xl bg-royal-purple px-6 py-3 text-sm font-bold text-white"
            >
              {t.clear}
            </button>
          </div>
        )}
      </section>

      {/* ================= WEATHER SECTION ================= */}

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 lg:px-8">
        <WeatherWidget />
      </section>

      {/* ================= ALEXANDRIA MAP SECTION ================= */}

      <section className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-5 lg:px-8">
        <SpotsMap spots={spotsData} />
      </section>

      {/* ================= SELECTED SPOT MODAL ================= */}

      {selectedSpot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-dark-plum/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedSpot(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className={`my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-2xl ${
              dark
                ? "bg-deep-purple text-cream"
                : "bg-cream text-dark-plum"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-royal-purple/20 to-sunny-gold/30 sm:h-56">
              <img
                src={
                  selectedSpot.image ||
                  fallbackImage(selectedSpot, selectedSpotIndex)
                }
                alt={getSpotName(selectedSpot)}
                onError={(e) =>
                  handleSpotImageError(
                    e,
                    selectedSpot,
                    selectedSpotIndex
                  )
                }
                className="h-full w-full object-cover"
              />

              <button
                type="button"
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
                  </div>
                </div>
              )}

              {selectedSpot.menu && selectedSpot.menu.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-black">{t.menu}</h3>

                  <div className="mt-4 overflow-hidden rounded-2xl border border-royal-purple/15">
                    {selectedSpot.menu.map((item, index) => (
                      <div
                        key={item.name + index}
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
              </div>

              <button
                type="button"
                onClick={() => setSelectedSpot(null)}
                className="mt-5 w-full rounded-xl border border-royal-purple/20 px-5 py-3 text-sm font-bold"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
