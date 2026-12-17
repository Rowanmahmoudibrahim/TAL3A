"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

// لو الصور جوه فولدر فرعي في public غيّري المسار مثلاً إلى "/images/mark-photo.jpg"
const testimonials = [
  { id: 1, key: "mark", image: "/mark-photo.jpg" },
  { id: 2, key: "einstein", image: "/Albert Einstein-photo.jpg" },
  { id: 3, key: "magdi", image: "/Magdi Yacoub-photo.jpg" },
];

// شكل كل كارت وهو متكوم (md وفوق بس)
// ltr: بيتحرك شمال، rtl (عربي): بيتحرك يمين، لأن ترتيب الكروت بيتعكس
const stackedStyles = [
  "md:z-30 md:-rotate-2",
  "md:z-20 md:translate-y-3 md:rotate-2 md:ltr:-translate-x-[calc(100%+1.5rem)] md:rtl:translate-x-[calc(100%+1.5rem)]",
  "md:z-10 md:translate-y-6 md:-rotate-1 md:ltr:-translate-x-[calc(200%+3rem)] md:rtl:translate-x-[calc(200%+3rem)]",
];

// شكل الكارت بعد ما يتفرد
const spreadStyle = "md:z-10 md:translate-x-0 md:translate-y-0 md:rotate-0";

export default function Testimonials() {
  const t = useTranslations("Testimonials");
  const gridRef = useRef(null);
  const [spread, setSpread] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSpread(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[var(--background)] px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-royal-purple rtl:tracking-normal dark:text-sunny-gold">
            {t("label")}
          </p>

          <h2 className="font-heading text-3xl font-extrabold text-[var(--foreground)] md:text-5xl">
            {t("title")}
          </h2>

          <p className="mt-4 text-[var(--foreground)]/70">{t("subtitle")}</p>
        </div>

        <div ref={gridRef} className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <article
              key={item.id}
              style={{ transitionDelay: spread ? `${i * 120}ms` : "0ms" }}
              className={`rounded-3xl border border-royal-purple/10 bg-white p-7 shadow-card transition-transform duration-700 ease-out dark:border-cream/10 dark:bg-deep-purple md:relative ${
                spread ? spreadStyle : stackedStyles[i]
              }`}
            >
              <div className="mb-5 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={t(`items.${item.key}.name`)}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <h3 className="font-bold text-royal-purple dark:text-sunny-gold">
                  {t(`items.${item.key}.name`)}
                </h3>
              </div>

              <p className="leading-8 text-[var(--foreground)]/80">
                "{t(`items.${item.key}.text`)}"
              </p>

              <div className="mt-5 text-sunny-gold">★★★★★</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}