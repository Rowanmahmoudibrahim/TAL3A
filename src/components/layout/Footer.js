import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import ExploreButton from "../ui/ExploreButton";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <path
        d="M14 8h2.5V4.5H14a4 4 0 0 0-4 4V11H7.5v3.5H10V21h3.5v-6.5H16L16.5 11h-3V8.8a.8.8 0 0 1 .5-.8z"
        fill="currentColor"
        stroke="none"
      />
    ),
  },
  {
    label: "X",
    href: "https://x.com/",
    icon: <path d="M6 6l12 12M18 6L6 18" />,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: (
      <>
        <rect
          x="3.5"
          y="6"
          width="17"
          height="12"
          rx="3.5"
          fill="currentColor"
          stroke="none"
        />
        <path d="M10.5 9.5v5l4-2.5z" fill="#F6E7FC" stroke="none" />
      </>
    ),
  },
];

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="relative mt-16 overflow-x-clip bg-[#3f1769] text-white">
      {/* الموج اللي فوق الفوتر */}
      <svg
        className="pointer-events-none absolute bottom-full left-0 block h-[32px] w-full sm:h-[42px] md:h-[52px]"
        viewBox="0 0 1279 52"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="top-wave-ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5aa6f6" />
            <stop offset="50%" stopColor="#7b86f6" />
            <stop offset="100%" stopColor="#5aa6f6" />
          </linearGradient>
        </defs>

        {/* جسم الموجة الأساسي */}
        <path
          d="M0.0 18.0 C16.7 21.0, 60.0 31.3, 100.0 36.0 C140.0 40.7, 206.7 44.2, 240.0 46.0 C273.3 47.8, 280.0 50.3, 300.0 47.0 C320.0 43.7, 340.0 30.7, 360.0 26.0 C380.0 21.3, 400.0 18.5, 420.0 19.0 C440.0 19.5, 460.0 25.0, 480.0 29.0 C500.0 33.0, 520.0 40.3, 540.0 43.0 C560.0 45.7, 580.0 46.5, 600.0 45.0 C620.0 43.5, 640.0 36.3, 660.0 34.0 C680.0 31.7, 700.0 29.5, 720.0 31.0 C740.0 32.5, 760.0 41.5, 780.0 43.0 C800.0 44.5, 820.0 42.0, 840.0 40.0 C860.0 38.0, 880.0 31.8, 900.0 31.0 C920.0 30.2, 940.0 31.8, 960.0 35.0 C980.0 38.2, 1000.0 48.8, 1020.0 50.0 C1040.0 51.2, 1060.0 45.8, 1080.0 42.0 C1100.0 38.2, 1120.0 31.0, 1140.0 27.0 C1160.0 23.0, 1176.8 21.8, 1200.0 18.0 C1223.2 14.2, 1265.8 6.3, 1279.0 4.0 V52 H0 Z"
          fill="#3f1769"
        />

        {/* الشريط الأزرق الأول (شمال) ماشي مع انحدار الموجة */}
        <path
          d="M0.0 18.0 C16.7 21.0, 60.0 31.3, 100.0 36.0 C140.0 40.7, 195.0 43.5, 225.0 45.2 C195.0 44.8, 140.0 42.8, 100.0 39.2 C60.0 35.5, 16.7 27.5, 0.0 25.0 Z"
          fill="url(#top-wave-ribbon)"
        />
        {/* لمعة أزرق فاتح جوه الشريط الأول */}
        <path
          d="M25.0 23.5 C55.0 29.0, 95.0 35.0, 145.0 39.8 C115.0 38.2, 70.0 33.5, 25.0 26.5 Z"
          fill="#b9d4ff"
          fillOpacity="0.65"
        />

        {/* الشريط البنفسجي الفاتح بتاعك في القمة الأولى */}
        <path
          d="M285.0 47.0 C291.7 45.2, 312.5 39.5, 325.0 36.0 C337.5 32.5, 344.2 28.8, 360.0 26.0 C375.8 23.2, 405.0 19.5, 420.0 19.0 C435.0 18.5, 439.2 21.2, 450.0 23.0 C460.8 24.8, 479.2 28.8, 485.0 30.0 C479.2 29.7, 460.8 28.5, 450.0 28.0 C439.2 27.5, 435.0 26.2, 420.0 27.0 C405.0 27.8, 375.8 30.8, 360.0 33.0 C344.2 35.2, 337.5 37.7, 325.0 40.0 C312.5 42.3, 291.7 45.8, 285.0 47.0 Z"
          fill="#7d3fd6"
        />
        <path
          d="M300.0 43.0 C308.3 41.0, 333.3 34.0, 350.0 31.0 C366.7 28.0, 384.2 25.7, 400.0 25.0 C415.8 24.3, 437.5 26.7, 445.0 27.0"
          fill="none"
          stroke="#fdf3eb"
          strokeOpacity="0.9"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* الشريط الأزرق التاني (في النص على القمة التانية) بنفس ستايل الموجة اللي تحت */}
        <path
          d="M625.0 42.5 C642.0 38.0, 650.0 35.2, 660.0 34.0 C680.0 31.7, 700.0 29.5, 720.0 31.0 C740.0 32.5, 760.0 41.5, 780.0 43.0 C795.0 44.1, 808.0 43.5, 820.0 42.2 C805.0 45.2, 788.0 46.8, 770.0 45.8 C750.0 44.5, 735.0 37.2, 718.0 36.2 C700.0 35.2, 680.0 36.5, 662.0 38.5 C648.0 40.0, 635.0 41.8, 625.0 42.5 Z"
          fill="url(#top-wave-ribbon)"
        />
        {/* لمعة أزرق فاتح جوه الشريط التاني */}
        <path
          d="M665.0 34.2 C682.0 32.2, 700.0 30.2, 718.0 31.5 C735.0 32.8, 752.0 39.2, 768.0 41.5 C750.0 40.2, 734.0 35.2, 716.0 34.2 C698.0 33.2, 680.0 34.2, 665.0 34.2 Z"
          fill="#b9d4ff"
          fillOpacity="0.65"
        />

        {/* الشريط الأزرق التالت (أقصى اليمين على الطلعة الكبيرة) */}
        <path
          d="M1050.0 47.0 C1062.0 45.2, 1070.0 43.8, 1080.0 42.0 C1100.0 38.2, 1120.0 31.0, 1140.0 27.0 C1160.0 23.0, 1176.8 21.8, 1200.0 18.0 C1223.2 14.2, 1265.8 6.3, 1279.0 4.0 L1279.0 13.5 C1262.0 16.2, 1225.0 22.0, 1200.0 25.5 C1175.0 29.0, 1160.0 30.2, 1140.0 34.0 C1120.0 37.8, 1100.0 43.2, 1080.0 45.8 C1068.0 47.2, 1058.0 47.5, 1050.0 47.0 Z"
          fill="url(#top-wave-ribbon)"
        />
        {/* لمعة أزرق فاتح جوه الشريط التالت */}
        <path
          d="M1115.0 32.5 C1135.0 28.0, 1158.0 23.8, 1195.0 18.8 C1225.0 14.5, 1255.0 9.5, 1279.0 5.5 L1279.0 9.5 C1255.0 13.2, 1225.0 18.0, 1195.0 22.0 C1160.0 26.8, 1138.0 30.2, 1115.0 32.5 Z"
          fill="#b9d4ff"
          fillOpacity="0.65"
        />
      </svg>

      {/* المحتوى */}
      <div className="relative z-10 flex flex-col items-center gap-5 px-6 pb-10 pt-6 md:px-8 lg:grid lg:h-[140px] lg:grid-cols-[1fr_auto_1fr] lg:items-start lg:gap-0 lg:px-[60px] lg:py-0">
        <Link
          href="/"
          className="mt-0 shrink-0 lg:-mt-[80px] lg:ml-[50px] lg:justify-self-start"
        >
          <Image
            src="/final-logoo.png"
            alt={t("brand")}
            width={512}
            height={479}
            className="h-[90px] w-auto sm:h-[105px] lg:h-[125px]"
          />
        </Link>

        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-10 lg:mt-[34px] lg:gap-[88px]">
          <div className="text-center">
            <p className="font-heading text-[19px] font-extrabold leading-tight sm:text-[21px]">
              {t("ctaTitle")}
            </p>
            <p className="mt-1 font-body text-[13px] text-white/90 sm:text-[14px]">
              {t("ctaSubtitle")}
            </p>
          </div>
          <div className="relative z-20 shrink-0">
            <ExploreButton />
          </div>
        </div>

        <div className="flex gap-[19px] lg:mr-[26px] lg:mt-[52px] lg:justify-self-end">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#f6e7fc] text-[#3f1769] ring-[3px] ring-[#2d1358]/70 transition hover:scale-110"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {s.icon}
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* الموج اللي جوه الفوتر */}
      <svg
        className="pointer-events-none relative -mt-6 block h-[24px] w-full sm:h-[30px] lg:absolute lg:left-0 lg:top-[100px] lg:mt-0 lg:h-[40px]"
        viewBox="0 0 1279 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tal3a-ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5aa6f6" />
            <stop offset="0.5" stopColor="#7b86f6" />
            <stop offset="1" stopColor="#5aa6f6" />
          </linearGradient>
        </defs>
        <path
          d="M0.0 21.0 C25.0 21.8, 96.7 26.3, 150.0 26.0 C203.3 25.7, 261.7 19.8, 320.0 19.0 C378.3 18.2, 446.7 19.7, 500.0 21.0 C553.3 22.3, 591.7 25.5, 640.0 27.0 C688.3 28.5, 741.7 31.5, 790.0 30.0 C838.3 28.5, 888.3 18.7, 930.0 18.0 C971.7 17.3, 1000.0 25.2, 1040.0 26.0 C1080.0 26.8, 1130.2 26.0, 1170.0 23.0 C1209.8 20.0, 1260.8 10.5, 1279.0 8.0 V40 H0 Z"
          fill="#2d1358"
        />
        <path
          d="M0.0 21.0 C25.0 21.8, 96.7 26.3, 150.0 26.0 C203.3 25.7, 261.7 19.8, 320.0 19.0 C378.3 18.2, 446.7 19.7, 500.0 21.0 C553.3 22.3, 591.7 25.5, 640.0 27.0 C688.3 28.5, 741.7 31.5, 790.0 30.0 C838.3 28.5, 888.3 18.7, 930.0 18.0 C971.7 17.3, 1000.0 25.2, 1040.0 26.0 C1080.0 26.8, 1130.2 26.0, 1170.0 23.0 C1209.8 20.0, 1260.8 10.5, 1279.0 8.0"
          fill="none"
          stroke="#7a4fd0"
          strokeOpacity="0.8"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M610.0 32.0 C623.3 31.2, 661.7 28.8, 690.0 27.0 C718.3 25.2, 750.0 23.2, 780.0 21.0 C810.0 18.8, 843.3 15.0, 870.0 14.0 C896.7 13.0, 920.8 13.7, 940.0 15.0 C959.2 16.3, 977.5 20.8, 985.0 22.0 L985.0 22.0 C975.8 22.7, 950.8 25.2, 930.0 26.0 C909.2 26.8, 885.0 25.8, 860.0 27.0 C835.0 28.2, 806.7 31.3, 780.0 33.0 C753.3 34.7, 728.3 37.2, 700.0 37.0 C671.7 36.8, 625.0 32.8, 610.0 32.0 Z"
          fill="url(#tal3a-ribbon)"
        />
        <path
          d="M700.0 27.0 C713.3 26.2, 753.3 23.7, 780.0 22.0 C806.7 20.3, 835.0 17.7, 860.0 17.0 C885.0 16.3, 918.3 17.8, 930.0 18.0 L930.0 18.0 C918.3 18.3, 885.0 18.7, 860.0 20.0 C835.0 21.3, 806.7 24.3, 780.0 26.0 C753.3 27.7, 713.3 29.3, 700.0 30.0 Z"
          fill="#b9d4ff"
          fillOpacity="0.55"
        />
        <path
          d="M1040.0 28.0 C1051.7 27.0, 1085.0 24.7, 1110.0 22.0 C1135.0 19.3, 1161.8 15.2, 1190.0 12.0 C1218.2 8.8, 1264.2 4.5, 1279.0 3.0 L1279.0 15.0 C1265.8 15.8, 1226.5 17.8, 1200.0 20.0 C1173.5 22.2, 1146.7 26.7, 1120.0 28.0 C1093.3 29.3, 1053.3 28.0, 1040.0 28.0 Z"
          fill="url(#tal3a-ribbon)"
        />
        <path
          d="M0.0 6.0 C5.8 7.0, 21.7 8.5, 35.0 12.0 C48.3 15.5, 72.5 24.5, 80.0 27.0 L80.0 27.0 C73.3 26.3, 53.3 24.0, 40.0 23.0 C26.7 22.0, 6.7 21.3, 0.0 21.0 Z"
          fill="#5fb0f7"
        />
      </svg>

      {/* الشريط اللي تحت */}
      <div className="relative flex flex-col items-center justify-between gap-2 bg-[#2d1358] px-6 py-3 text-center font-body text-[12px] text-white/90 sm:flex-row sm:py-2.5 lg:h-[30px] lg:pl-[48px] lg:pr-[62px] lg:py-0">
        <p>{t("rights")}</p>
        <div className="flex flex-wrap items-center justify-center gap-[9px]">
          <a href="#" className="hover:text-[#ffb03a]">
            {t("terms")}
          </a>
          <span className="text-white/40">|</span>
          <a href="#" className="hover:text-[#ffb03a]">
            {t("privacy")}
          </a>
          <span className="text-white/40">|</span>
          <a href="#" className="hover:text-[#ffb03a]">
            {t("contact")}
          </a>
        </div>
      </div>
    </footer>
  );
}