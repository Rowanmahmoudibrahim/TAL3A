
"use client";

import { spotsData } from "@/data/spotsData";
import WeatherWidget from "@/components/layout/WeatherWidget";
import SpotsMap from "@/components/map/SpotsMap";
import { useMemo, useState, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";

const LAST_RESORT_IMAGE =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80";

const FALLBACKS = {
  iceCream: [
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=800&q=80",
  ],
  streetFood: [
    "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
  ],
  hotDrinks: [
    "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80",
  ],
  juices: [
    "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
  ],
  cafes: [
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
  ],
  restaurants: [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
  ],
  cinema: [
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
  ],
  outings: [
    "https://images.unsplash.com/photo-1507525428034-b723cf961dbe?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80",
  ],
};

function fallbackImage(spot, seed = 0) {
  const text =
    `${spot.id || ""} ${spot.name || ""} ${spot.nameAr || ""} ${spot.categoryAr || ""} ${(spot.interests || []).join(" ")}`.toLowerCase();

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
  { id: "Historical", en: "Museums & History", ar: "متاحف وآثار", icon: "🏛️" },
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
    next: "Next",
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
    next: "التالي",
  },
};

function money(value, locale = "en") {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "—";
  }

  if (locale === "ar") {
    const formatted = number.toLocaleString("ar-EG", {
      maximumFractionDigits: 2,
    });

    return `${formatted} ج.م`;
  }

  const formatted = number.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });

  return `${formatted} EGP`;
}

function isQuickPickItem(spot) {
  const cost = Number(spot.averageCost);
  const isUnder50 = Number.isFinite(cost) && cost > 0 && cost <= 50;
  const isMarkedQuick = spot.quickPick === true;

  const text =
    `${spot.id || ""} ${spot.name || ""} ${spot.nameAr || ""} ${spot.categoryAr || ""}`.toLowerCase();

  const isGelatoOrAminOrQuick =
    spot.id === "kebda-el-falah" ||
    spot.id === "ice-cream-azza" ||
    spot.id === "kebda-am-amin-makkah" ||
    spot.id === "farouk-coffee-raml" ||
    spot.id === "corniche-hot-chocolate-carts" ||
    spot.id === "fresco-gelateria" ||
    spot.id === "el-nezamy-bahary" ||
    text.includes("gelat") ||
    text.includes("جيلاتي") ||
    text.includes("آيس") ||
    text.includes("amin") ||
    text.includes("أمين");

  return isUnder50 || isMarkedQuick || isGelatoOrAminOrQuick;
}

export default function SpotsPage() {
  const language = useLocale();
  const tMap = useTranslations("Map");

  // Read the root HTML theme class so this page stays in sync with the
  // theme-init script and ThemeProvider, even during the initial render.
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setDark(root.classList.contains("dark"));

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const [category, setCategory] = useState("All");
  const [quickOnly, setQuickOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [selectedSpotIndex, setSelectedSpotIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMapOpen, setIsMapOpen] = useState(false);

  const mapSectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMapOpen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    const currentSection = mapSectionRef.current;

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => observer.disconnect();
  }, []);

  const itemsPerPage = 9;
  const ar = language === "ar";
  const t = labels[ar ? "ar" : "en"];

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
        if (!isQuickPickItem(spot)) return false;
      } else if (category !== "All" && spot.category !== category) {
        return false;
      }

      if (q) {
        const text = [
          spot.name,
          spot.nameAr,
          spot.district,
          spot.districtAr,
          spot.category,
          spot.categoryAr,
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
    Math.ceil(filteredSpots.length / itemsPerPage),
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedSpots = filteredSpots.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage,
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
  const getDescription = (s) => (ar ? s.descriptionAr : s.description);
  const getOpening = (s) => (ar ? s.openingHoursAr : s.openingHours);
  const getMenuItemName = (i) => (ar ? i.nameAr : i.name);

  const scrollToPlaces = () =>
    document.getElementById("places")?.scrollIntoView({
      behavior: "smooth",
    });

  const chipClass = (active) =>
    `flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer select-none whitespace-nowrap ${
      active
        ? "bg-royal-purple text-white shadow-lg scale-105 border border-royal-purple"
        : dark
          ? "border border-cream/10 bg-deep-purple hover:border-royal-purple text-cream hover:bg-royal-purple/20"
          : "border border-deep-purple/10 bg-white hover:border-royal-purple text-dark-plum hover:bg-royal-purple/10"
    }`;

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${
        dark ? "bg-dark-plum text-cream" : "bg-cream text-dark-plum"
      }`}
    >
      <section
        id="places"
        className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-5 sm:py-12 lg:px-8 lg:py-14"
      >
        <div className="mb-7 sm:mb-10">
          <h2
            aria-label={t.results}
            className="text-2xl font-black leading-relaxed sm:text-3xl lg:text-4xl xl:text-5xl"
          >
            {t.results}
          </h2>
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCurrentPage(1);
          }}
          placeholder={t.search}
          className={`mb-5 w-full min-w-0 rounded-xl sm:rounded-2xl border px-4 py-3.5 sm:px-5 sm:py-4 text-sm outline-none transition focus:border-royal-purple ${
            dark
              ? "border-cream/10 bg-deep-purple text-cream placeholder:text-cream/40"
              : "border-deep-purple/10 bg-white text-dark-plum placeholder:text-dark-plum/40"
          }`}
        />

        <div className="mb-8 w-full max-w-full min-w-0 overflow-x-auto overflow-y-hidden touch-pan-x scrollbar-hide pb-3 sm:mb-10">
          <div className="flex w-max min-w-full flex-nowrap gap-2.5 px-2 sm:gap-3 sm:px-15">
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCategoryClick(item.id)}
                className={chipClass(category === item.id && !quickOnly)}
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
        </div>

        {paginatedSpots.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">
              {paginatedSpots.map((spot, index) => {
                const uniqueIdx =
                  (safePage - 1) * itemsPerPage + index;

                return (
                  <article
                    key={spot.id}
                    className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl border transition duration-300 hover:-translate-y-1 hover:shadow-card ${
                      dark
                        ? "border-cream/10 bg-deep-purple/70"
                        : "border-deep-purple/10 bg-white shadow-sm"
                    }`}
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-royal-purple/20 via-alex-blue/20 to-sunny-gold/30 sm:h-52 lg:h-56">
                      <img
                        src={spot.image || fallbackImage(spot, uniqueIdx)}
                        alt={getSpotName(spot)}
                        loading="lazy"
                        onError={(e) =>
                          handleSpotImageError(e, spot, uniqueIdx)
                        }
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">
                      <div className="flex min-w-0 items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] sm:text-[11px] font-black tracking-wider text-royal-purple">
                            {getSpotCategory(spot)}
                          </p>

                          <h3 className="mt-1 break-words text-base font-black leading-snug sm:text-lg lg:text-xl">
                            {getSpotName(spot)}
                          </h3>
                        </div>

                        <span className="max-w-[90px] shrink-0 break-words rounded-lg bg-sunny-gold/20 px-2 py-1 text-[9px] sm:text-[10px] font-black text-center">
                          {getBudgetLabel(spot.budget)}
                        </span>
                      </div>

                      <p className="mt-3 min-h-[3rem] line-clamp-2 text-xs leading-6 opacity-65 sm:mt-4 sm:text-sm">
                        {getDescription(spot)}
                      </p>

                      <div className="mt-4 rounded-xl sm:rounded-2xl bg-royal-purple/10 p-3.5 sm:p-4">
                        <p className="text-[10px] font-bold opacity-60">
                          {t.average}
                        </p>

                        <p
                          className={`mt-1.5 break-words text-xl font-black sm:text-2xl ${
                            dark ? "text-white" : "text-royal-purple"
                          }`}
                        >
                          {money(spot.averageCost, language)}
                        </p>

                        <p className="mt-1 text-[10px] leading-5 opacity-65">
                          {getAverageLabel(spot)}
                        </p>
                      </div>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4 sm:pt-5">
                        <span className="text-[11px] sm:text-xs opacity-55">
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
                          className="rounded-lg sm:rounded-xl bg-royal-purple px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] sm:text-xs font-bold text-white transition hover:bg-deep-purple"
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
              <div className="mt-8 sm:mt-12 flex flex-wrap items-center justify-center gap-2">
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
                    className={`h-9 w-9 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl text-xs font-black transition ${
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
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl sm:rounded-3xl border border-dashed border-royal-purple/40 px-4 py-14 sm:px-5 sm:py-20 text-center">
            <span className="text-4xl sm:text-5xl">🔎</span>

            <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-black">
              {t.empty}
            </h3>

            <p className="mt-3 text-xs sm:text-sm opacity-60">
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
              className="mt-5 sm:mt-6 rounded-xl bg-royal-purple px-5 sm:px-6 py-3 text-xs sm:text-sm font-bold text-white"
            >
              {t.clear}
            </button>
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-7xl px-3 py-6 sm:px-5 sm:py-8 lg:px-8">
        <WeatherWidget />
      </section>

      <section
        ref={mapSectionRef}
        className="mx-auto w-full max-w-7xl px-3 pb-8 pt-3 sm:px-5 sm:pb-12 lg:px-8"
      >
        <div
          className={`overflow-hidden rounded-2xl sm:rounded-3xl border-2 transition-all duration-700 ${
            dark
              ? "border-royal-purple/70 bg-deep-purple"
              : "border-royal-purple/60 bg-white shadow-xl shadow-royal-purple/10"
          }`}
        >
          <div className="flex items-center gap-3 px-4 py-4 sm:px-7 sm:py-5">
            <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-royal-purple/10 overflow-hidden">
              <img
                src="/logo.png"
                alt="TAL3A Logo"
                className="h-full w-full object-contain p-1"
              />
            </div>

            <div className="min-w-0">
              <h2 className="text-base font-black sm:text-lg lg:text-xl">
                {tMap("sectionTitle")}
              </h2>

              <p className="mt-1 text-[10px] sm:text-xs opacity-50">
                {tMap("sectionSubtitle")}
              </p>
            </div>
          </div>

          <div
            className={`grid transition-all duration-1000 ease-in-out ${
              isMapOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden min-h-0">
              <div className="border-t-2 border-royal-purple/30 p-1.5 sm:p-3 lg:p-4">
                <div className="w-full min-w-0 overflow-hidden rounded-xl sm:rounded-2xl">
                  {isMapOpen && (
                    <SpotsMap key="spots-map" spots={spotsData} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedSpot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-dark-plum/80 p-2 sm:p-4 backdrop-blur-sm"
          onClick={() => setSelectedSpot(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className={`my-auto max-h-[94dvh] sm:max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl sm:rounded-3xl shadow-2xl ${
              dark
                ? "bg-deep-purple text-cream"
                : "bg-cream text-dark-plum"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-40 sm:h-48 lg:h-56 w-full overflow-hidden bg-gradient-to-br from-royal-purple/20 to-sunny-gold/30">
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
                aria-label="Close"
                className="absolute right-3 top-3 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white text-xl sm:text-2xl text-dark-plum shadow"
              >
                ×
              </button>
            </div>

            <div className="p-4 sm:p-6 lg:p-8">
              <p className="text-[10px] sm:text-xs font-black tracking-widest text-royal-purple">
                {getSpotCategory(selectedSpot)}
              </p>

              <h2 className="mt-2 sm:mt-3 break-words text-xl font-black sm:text-2xl lg:text-3xl">
                {getSpotName(selectedSpot)}
              </h2>

              <p className="mt-3 sm:mt-4 text-xs sm:text-sm leading-7 opacity-70">
                {getDescription(selectedSpot)}
              </p>

              <div className="mt-5 sm:mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl sm:rounded-2xl bg-royal-purple/10 p-3 sm:p-4">
                  <p className="text-[10px] sm:text-xs opacity-60">
                    {t.average}
                  </p>

                  <p
                    className={`mt-2 break-words text-xl sm:text-2xl font-black ${
                      dark ? "text-white" : "text-royal-purple"
                    }`}
                  >
                    {money(selectedSpot.averageCost, language)}
                  </p>

                  <p className="mt-2 text-[10px] sm:text-xs leading-5 opacity-65">
                    {getAverageLabel(selectedSpot)}
                  </p>
                </div>

                <div className="rounded-xl sm:rounded-2xl bg-sunny-gold/15 p-3 sm:p-4">
                  <p className="text-[10px] sm:text-xs opacity-60">
                    {t.opening}
                  </p>

                  <p className="mt-2 text-xs sm:text-sm font-bold leading-6 break-words">
                    {getOpening(selectedSpot)}
                  </p>
                </div>
              </div>

              {selectedSpot.ticketPrices && (
                <div className="mt-5 sm:mt-6 rounded-xl sm:rounded-2xl border border-royal-purple/20 p-3 sm:p-4">
                  <h3 className="text-sm sm:text-base font-black">
                    {t.ticket}
                  </h3>

                  <div className="mt-3 sm:mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedSpot.ticketPrices.egyptianStudent !==
                      undefined && (
                      <div>
                        <p className="text-[10px] sm:text-xs opacity-60">
                          {t.student}
                        </p>

                        <p
                          className={`mt-1 text-lg sm:text-xl font-black ${
                            dark ? "text-white" : "text-royal-purple"
                          }`}
                        >
                          {money(
                            selectedSpot.ticketPrices.egyptianStudent,
                            language
                          )}
                        </p>
                      </div>
                    )}

                    {selectedSpot.ticketPrices.egyptianAdult !==
                      undefined && (
                      <div>
                        <p className="text-[10px] sm:text-xs opacity-60">
                          {t.adult}
                        </p>

                        <p
                          className={`mt-1 text-lg sm:text-xl font-black ${
                            dark ? "text-white" : "text-royal-purple"
                          }`}
                        >
                          {money(
                            selectedSpot.ticketPrices.egyptianAdult,
                            language
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {selectedSpot.menu && selectedSpot.menu.length > 0 && (
                <div className="mt-5 sm:mt-6">
                  <h3 className="text-sm sm:text-base font-black">
                    {t.menu}
                  </h3>

                  <div className="mt-3 sm:mt-4 overflow-hidden rounded-xl sm:rounded-2xl border border-royal-purple/15">
                    {selectedSpot.menu.map((item, index) => (
                      <div
                        key={item.name + index}
                        className={`flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4 ${
                          index % 2 === 0
                            ? dark
                              ? "bg-dark-plum/40"
                              : "bg-white/70"
                            : ""
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-bold break-words">
                            {getMenuItemName(item)}
                          </p>

                          <p className="mt-1 text-[10px] opacity-50">
                            {item.category}
                          </p>
                        </div>

                        <p
                          className={`shrink-0 text-sm sm:text-base font-black ${
                            dark ? "text-white" : "text-royal-purple"
                          }`}
                        >
                          {money(item.price, language)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 sm:mt-6 rounded-xl sm:rounded-2xl bg-sunny-gold/15 p-3 sm:p-4">
                <p className="text-xs sm:text-sm font-black">
                  {t.estimated}
                </p>

                <p className="mt-2 text-xs sm:text-sm leading-6">
                  {getAverageNote(selectedSpot)}
                </p>

                <p className="mt-3 text-[10px] opacity-60">
                  {t.verified}: {selectedSpot.verifiedOn}
                </p>
              </div>

              <div className="mt-5 sm:mt-7 flex flex-col gap-3">
                <a
                  href={selectedSpot.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full rounded-xl bg-royal-purple px-4 sm:px-5 py-3.5 sm:py-4 text-center text-xs sm:text-sm font-bold text-white transition hover:bg-deep-purple"
                >
                  📍 {t.directions}
                </a>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSpot(null)}
                className="mt-3 sm:mt-5 w-full rounded-xl border border-royal-purple/20 px-5 py-3 text-xs sm:text-sm font-bold transition hover:bg-royal-purple/10"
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
