
import { spotsData as rawSpots } from "./spotsDataOld";

// ---------- أماكن اتشالت لأنها مش حقيقية أو مكررة ----------
const REMOVE_IDS = new Set([
  "work-hub-smouha",
  "sidi-gaber-study-lounge",
  "laurent-seafood-grill",
  "smouha-specialty-coffee",
  "stanley-seaside-cafe",
  "sheikh-el-balad-alex",
  "moukhtar-el-shamy-alex",
  "workspace-laurent",
  "workspace-stanley",
  "a-roma-gelato-raml",
  "bazooka-smouha",
  "heart-attack-alex",
  "roastery-gleem",
  "workspace-fouad-st",
  "la-creme-patisserie-smouha",
  "mohamed-ahmed-raml",
  "trianon-saad-zaghloul",
  "abou-shakra-alexandria",
  "balbaa-village-alex"
]);

// ---------- أماكن شعبية وحقيقية من قلب إسكندرية ----------
const AUTHENTIC_ALEX_SPOTS = [
  {
    id: "kebda-el-falah",
    name: "Kebda El Falah",
    nameAr: "كبدة الفلاح",
    category: "Restaurants",
    categoryAr: "مطاعم",
    district: "Mahatet El Raml",
    districtAr: "محطة الرمل",
    address: "Mahatet El Raml, Alexandria, Egypt",
    description: "The absolute legendary street food icon of Alexandria. Famous for small, sizzling Alexandrian liver sandwiches served rapid-fire with lime, peppers, and warm local vibes.",
    descriptionAr: "أشهر وأقدم مكان كبدة إسكندراني في محطة الرمل. علامة شعبية معروفة بالسندوتشات السخنة السريعة بالليمون والفلفل والعيش الصغير واللمة والزحمة الحلوة.",
    indoor: false,
    budget: "budget",
    moods: ["Hungry", "Lively", "Authentic"],
    interests: ["Street Food", "Local Favorites"],
    averageCost: 35,
    averageCostLabel: "Price for 3-4 liver sandwiches + drinks",
    averageCostLabelAr: "سعر 3 لـ 4 سندوتشات كبدة وحاجة ساقعة",
    averageCostNote: "Legendary fast-service kebda sandwiches at roughly 8-10 EGP per sandwich.",
    averageCostNoteAr: "سندوتشات كبدة إسكندراني سريعة (السندوتش بـ 8-10 جنيه) مع المخلل والفلفل.",
    priceType: "estimated",
    currency: "EGP",
    menu: [
      { name: "Kebda Sandwich", nameAr: "سندوتش كبدة", price: 9, category: "Sandwiches" },
      { name: "Pickles & Peppers", nameAr: "مخلل وفلفل حامي", price: 3, category: "Sides" },
      { name: "Soft Drink / Water", nameAr: "حاجة ساقعة / مياه", price: 10, category: "Drinks" }
    ],
    menuUrl: "",
    image: "/kebda-el-falah.jpg",
    verifiedOn: "2026-12-16",
    openingHours: "8:00 AM - 3:00 AM",
    openingHoursAr: "8:00 صباحاً - 3:00 فجراً",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kebda+El+Falah+Mahatet+El+Raml+Alexandria",
    sourceUrl: ""
  },
  {
    id: "ice-cream-azza",
    name: "Gelati Azza",
    nameAr: "جيلاتي عزة",
    category: "Cafes",
    categoryAr: "آيس كريم وجيلاتي",
    district: "Bahary & Corniche",
    districtAr: "بحري والكورنيش",
    address: "Alexandria Corniche, Bahary, Alexandria, Egypt",
    description: "The most historic gelato spot in Alexandria. Known for classic mastic (mestaqa), milk, mango, and baked cones overlooking the sea since decades.",
    descriptionAr: "أقدم وأشهر جيلاتي على كورنيش إسكندرية وبحري. معروف بـ 'المستكة' والحليب والمانجو والكسكسي باللبن وجو البحر الأصيل.",
    indoor: false,
    budget: "budget",
    moods: ["Happy", "Sweet", "Seaside"],
    interests: ["Desserts", "Ice Cream", "Tradition"],
    averageCost: 20,
    averageCostLabel: "Average price for a cone or cup",
    averageCostLabelAr: "متوسط سعر البسكوتة أو الكوباية",
    averageCostNote: "Ranges from 15 EGP for a small scoop to 35 EGP for mixed specialties.",
    averageCostNoteAr: "الأسعار بتبدأ من 15 جنيه للبسكوتة العادية لـ 35-40 جنيه للعلب والمشكل.",
    priceType: "estimated",
    currency: "EGP",
    menu: [
      { name: "Standard Cone (Mastic / Milk)", nameAr: "بسكوتة مستكة / حليب", price: 15, category: "Gelato" },
      { name: "Mixed Medium Cup", nameAr: "كوب متوسط مشكل", price: 25, category: "Gelato" },
      { name: "Special Box / Toppings", nameAr: "علبة ميكس مكسرات", price: 40, category: "Gelato" }
    ],
    menuUrl: "",
    image: "/gelati-azza.jpg",
    verifiedOn: "2026-12-16",
    openingHours: "10:00 AM - 2:00 AM",
    openingHoursAr: "10:00 صباحاً - 2:00 بعد منتصف الليل",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gelati+Azza+Alexandria",
    sourceUrl: ""
  },
  {
    id: "kebda-am-amin-makkah",
    name: "Kebda Am Amin & Makkah Juice",
    nameAr: "كبدة عم أمين وعصير مكة",
    category: "Restaurants",
    categoryAr: "مطاعم وعصائر",
    district: "Mansheya",
    districtAr: "المنشية",
    address: "Mansheya Square, Alexandria, Egypt",
    description: "A legendary local combo in Mansheya! Sizzling local beef liver & hawawshi at Am Amin, followed directly by fresh sugarcane or mango juice at Makkah right beside him.",
    descriptionAr: "الثنائي الشعبي الأشهر في المنشية! سندوتشات كبدة وحواوشي سخنة من إيد عم أمين، وتكمل الخروجة بكوباية عصير قصب أو مانجو مثلجة من عصير مكة جنبه علطول.",
    indoor: false,
    budget: "budget",
    moods: ["Local", "Hungry", "Energetic"],
    interests: ["Street Food", "Local Drinks"],
    averageCost: 35,
    averageCostLabel: "Meal + fresh juice per person",
    averageCostLabelAr: "وجبة كبدة أو حواوشي + عصير قصب للفرد",
    averageCostNote: "Street sandwiches 8-12 EGP, sugarcane juice 8-12 EGP.",
    averageCostNoteAr: "سندوتشات كبدة وحواوشي (8-12 جنيه) + كوباية عصير قصب فريش (8-12 جنيه).",
    priceType: "estimated",
    currency: "EGP",
    menu: [
      { name: "Kebda / Sogoq Sandwich", nameAr: "سندوتش كبدة / سجق", price: 10, category: "Sandwiches" },
      { name: "Hawawshi Loaf", nameAr: "رغيف حواوشي", price: 20, category: "Street Food" },
      { name: "Sugarcane Juice (Makkah)", nameAr: "عصير قصب (مكة)", price: 10, category: "Drinks" },
      { name: "Fresh Mango Juice (Makkah)", nameAr: "عصير مانجو فريش (مكة)", price: 20, category: "Drinks" }
    ],
    menuUrl: "",
    image: "/am-amin-makkah.jpg",
    verifiedOn: "2026-12-16",
    openingHours: "9:00 AM - 2:00 AM",
    openingHoursAr: "9:00 صباحاً - 2:00 بعد منتصف الليل",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kebda+Am+Amin+Mansheya+Alexandria",
    sourceUrl: ""
  },
  {
    id: "farouk-coffee-raml",
    name: "Ahwet Farouk & Street Coffee",
    nameAr: "قهوة فاروق ومشروبات محطة الرمل",
    category: "Cafes",
    categoryAr: "كافيهات ومشروبات",
    district: "Mahatet El Raml",
    districtAr: "محطة الرمل",
    address: "Mahatet El Raml Square, Alexandria, Egypt",
    description: "Classic Alexandria street coffee and hot chocolate served fast on the go while walking through downtown.",
    descriptionAr: "قهوة تركي وهوت شوكليت وشاي بالنعناع على الماشي وسط محطة الرمل بأرخص سعر وأحلى قعدة.",
    indoor: false,
    budget: "budget",
    quickPick: true,
    moods: ["Relaxed", "Cozy"],
    interests: ["Coffee", "Hot Chocolate", "Street Vibes"],
    averageCost: 25,
    averageCostLabel: "Coffee or Hot Chocolate on the go",
    averageCostLabelAr: "قهوة تركي أو هوت شوكليت في الشارع",
    averageCostNote: "Turkish coffee 15-20 EGP, Hot Chocolate 25-35 EGP.",
    averageCostNoteAr: "القهوة بـ 15-20 جنيه، والهوت شوكليت بـ 25-35 جنيه.",
    priceType: "estimated",
    currency: "EGP",
    menu: [
      { name: "Turkish Coffee", nameAr: "قهوة تركي", price: 18, category: "Hot Drinks" },
      { name: "Hot Chocolate", nameAr: "هوت شوكليت", price: 30, category: "Hot Drinks" },
      { name: "Mint Tea", nameAr: "شاي بالنعناع", price: 12, category: "Hot Drinks" }
    ],
    menuUrl: "",
    image: "/street-coffee.jpg",
    verifiedOn: "2026-12-16",
    openingHours: "7:00 AM - 2:00 AM",
    openingHoursAr: "7:00 صباحاً - 2:00 فجراً",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mahatet+El+Raml+Coffee+Alexandria",
    sourceUrl: ""
  },
  {
    id: "corniche-hot-chocolate-carts",
    name: "Corniche Hot Drinks & Ice Cream",
    nameAr: "عربيات الهوت شوكليت والجيلاتي على الكورنيش",
    category: "Cafes",
    categoryAr: "مشروبات وآيس كريم",
    district: "Corniche & Stanley",
    districtAr: "الكورنيش وستانلي",
    address: "Alexandria Corniche, Egypt",
    description: "Takeaway hot chocolate, sahlab, and soft-serve ice cream right by the sea under 50 EGP.",
    descriptionAr: "كوباية هوت شوكليت أو سحلب سخن في الشتا، أو آيس كريم سوفت قدام البحر مباشرة بأقل من 50 جنيه.",
    indoor: false,
    budget: "budget",
    quickPick: true,
    moods: ["Seaside", "Happy"],
    interests: ["Hot Chocolate", "Ice Cream", "Walks"],
    averageCost: 35,
    averageCostLabel: "Hot chocolate or soft ice cream by the sea",
    averageCostLabelAr: "هوت شوكليت أو آيس كريم على البحر",
    averageCostNote: "Most takeaway cups and cones range from 20 to 45 EGP.",
    averageCostNoteAr: "الأسعار بتتراوح من 20 لـ 45 جنيه حسب الإضافات.",
    priceType: "estimated",
    currency: "EGP",
    menu: [
      { name: "Hot Chocolate Cup", nameAr: "كوباية هوت شوكليت", price: 35, category: "Hot Drinks" },
      { name: "Sahlab with Nuts", nameAr: "سحلب بالمكسرات", price: 30, category: "Hot Drinks" },
      { name: "Soft Ice Cream Cone", nameAr: "آيس كريم سوفت", price: 20, category: "Ice Cream" }
    ],
    menuUrl: "",
    image: "/corniche-drinks.jpg",
    verifiedOn: "2026-12-16",
    openingHours: "12:00 PM - 3:00 AM",
    openingHoursAr: "12:00 ظهراً - 3:00 فجراً",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Stanley+Bridge+Corniche+Alexandria",
    sourceUrl: ""
  },
];

// ---------- إضافة أماكن الجيلاتي ----------
function iceCream(o) {
  return {
    category: "Cafes",
    categoryAr: "آيس كريم وجيلاتي",
    indoor: true,
    budget: "budget",
    moods: ["Happy", "Relaxed"],
    interests: ["Desserts", "Ice Cream"],
    averageCost: 20,
    averageCostLabel: "Average price for 1-2 scoops",
    averageCostLabelAr: "متوسط سعر بولة أو بولتين",
    averageCostNote: "Classic traditional ice cream on Alexandria streets.",
    averageCostNoteAr: "آيس كريم تقليدي إسكندراني بأسعار تبدأ من 15-25 جنيه.",
    priceType: "estimated",
    currency: "EGP",
    menu: [],
    menuUrl: "",
    image: "",
    verifiedOn: "2026-12-16",
    priceNote: "Affordable traditional pricing.",
    priceNoteAr: "أسعار اقتصادية شعبية.",
    ...o
  };
}

const ICE_CREAM_SPOTS = [
  iceCream({
    id: "fresco-gelateria",
    name: "Fresco Gelateria",
    nameAr: "فريسكو جيلاتيريا",
    district: "Fouad Street",
    districtAr: "شارع فؤاد",
    address: "48 Fouad Street, Alexandria, Egypt",
    description: "An Italian-style gelato shop in central Alexandria, known for fruit flavors, waffles and crepes.",
    descriptionAr: "محل جيلاتو إيطالي في وسط إسكندرية، معروف بنكهات الفواكه والوافل والكريب.",
    openingHours: "Check current hours before visiting.",
    openingHoursAr: "يُفضّل التأكد من المواعيد قبل الزيارة.",
    image: "/fresco-gelateria.jpg",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Fresco+Gelateria+Fouad+Street+Alexandria"
  }),
  iceCream({
    id: "el-nezamy-bahary",
    name: "El Nezamy",
    nameAr: "النظامي",
    district: "Bahary",
    districtAr: "بحري",
    address: "Facing Bahary beach, Alexandria, Egypt",
    description: "A traditional Alexandrian ice cream spot facing the beach and the colorful boats of Bahary.",
    descriptionAr: "آيس كريم إسكندراني تقليدي قدام شاطئ بحري والمراكب الملونة.",
    indoor: false,
    openingHours: "Check current hours before visiting.",
    openingHoursAr: "يُفضّل التأكد من المواعيد قبل الزيارة.",
    image: "/el-nezamy.jpg",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=El+Nezamy+Ice+Cream+Bahary+Alexandria"
  })
];

// ---------- توحيد تصنيفات الميزانية ----------
const BUDGET_FIX = {
  budget: "budget",
  moderate: "moderate",
  medium: "moderate",
  high: "premium",
  premium: "premium",
  expensive: "premium"
};

// ---------- دمج البيانات ومنع التكرار ----------
const seen = new Set();

export const spotsData = [
  ...AUTHENTIC_ALEX_SPOTS,
  ...rawSpots,
  ...ICE_CREAM_SPOTS
]
  .filter((spot) => {
    if (REMOVE_IDS.has(spot.id)) return false;
    if (seen.has(spot.id)) return false;

    seen.add(spot.id);
    return true;
  })
  .map((spot) => ({
    ...spot,

    // الصور الموجودة داخل public مباشرة
    image: spot.image || `/${spot.id}.jpg`,

    budget: BUDGET_FIX[spot.budget] || "moderate",

    openingHours:
      spot.openingHours || "Check current hours before visiting.",

    openingHoursAr:
      spot.openingHoursAr || "يُفضّل التأكد من المواعيد قبل الزيارة.",

    menu: (spot.menu || []).map((item) => ({
      ...item,
      nameAr: item.nameAr || item.name,
      category: item.category || ""
    }))
  }));
