"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const features = [
  {
    key: "spots",
    image: "/find-spot.png",
    href: "/spots",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    key: "outing",
    image: "/plan-day.png",
    href: "/outing",
    className: "",
  },
  {
    key: "profile",
    image: "/photo memorie.png",
    href: "/profile",
    className: "",
  },
];

export default function Features() {
  const t = useTranslations("Features");

  return (
    <section
      id="features"
      className="scroll-mt-24 bg-[var(--background)] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-royal-purple rtl:tracking-normal dark:text-sunny-gold">
            {t("label")}
          </p>
          <h2 className="font-heading text-2xl font-extrabold leading-tight text-[var(--foreground)] md:text-5xl lg:text-6xl">
            <span className="whitespace-nowrap">{t("titleLine1")}</span>

            <span className="block text-royal-purple dark:text-sunny-gold">
              {t("titleLine2")}
            </span>
          </h2>
        </div>

        <div className="grid auto-rows-[240px] gap-5 md:grid-cols-3 md:auto-rows-[260px]">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className={`group relative block overflow-hidden rounded-3xl ${feature.className}`}
            >
              <img
                src={feature.image}
                alt={t(`items.${feature.key}.title`)}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

              {/* Destination pill that appears on hover */}
              <div className="absolute end-5 top-5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-4 py-1.5 font-body text-xs font-extrabold text-royal-purple shadow-lg backdrop-blur-sm dark:bg-dark-plum/95 dark:text-sunny-gold">
                  {t(`items.${feature.key}.destination`)}
                  <span aria-hidden="true" className="rtl:-scale-x-100">
                    ↗
                  </span>
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h3 className="mb-2 text-2xl font-bold text-white md:text-3xl">
                  {t(`items.${feature.key}.title`)}
                </h3>

                <p className="text-sm text-white/80 md:text-base">
                  {t(`items.${feature.key}.description`)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}