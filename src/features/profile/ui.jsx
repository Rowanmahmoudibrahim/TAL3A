"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";

export const card =
  "rounded-card border border-royal-purple/10 bg-white shadow-card dark:border-cream/10 dark:bg-deep-purple";

export const soft =
  "rounded-button border border-royal-purple/10 bg-cream dark:border-cream/10 dark:bg-dark-plum";

export const field = `${soft} w-full px-3 py-2 text-sm`;

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-button px-5 py-2 text-sm font-bold transition hover:-translate-y-0.5";

export const btn = {
  purple: `${base} bg-royal-purple text-white`,
  gold: `${base} bg-sunny-gold text-dark-plum`,
  line: `${base} border border-royal-purple text-royal-purple dark:border-cream/50 dark:text-cream`,
};

export const accent = "text-royal-purple dark:text-sunny-gold";

// بدل TYPES القديمة
export function useTypes() {
  const t = useTranslations("Profile.types");

  return {
    solo: t("solo"),
    group: t("group"),
    sadrod: t("sadrod"),
  };
}
export const TYPES = {
  solo: "Solo",
  group: "Group",
  sadrod: "Day Trip",
};

export const formatDate = (d, locale = "en") => {
  const date = new Date(d);

  return d && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
        timeZone: "UTC",
      })
    : "";
};
export const digits = (v, locale) =>
  locale === "ar"
    ? String(v).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d])
    : String(v);

export const formatMonth = (d, locale = "en") =>
  new Date(d).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export function Page({ children, narrow }) {
  return (
    <div
      className={`mx-auto w-full px-4 py-10 sm:px-6 ${
        narrow ? "max-w-2xl" : "max-w-6xl"
      }`}
    >
      {children}
    </div>
  );
}

export const Loading = () => (
  <Page>
    <p role="status">Loading your tal3as…</p>
  </Page>
);

// Back Button
export const Back = ({
  href = "/profile",
  children = "Back to Profile",
}) => (
  <Link
    href={href}
    className="
      mb-7 inline-flex w-fit items-center justify-center
      rounded-full border-2 border-royal-purple/15
      bg-white/80 px-6 py-3
      text-sm font-bold text-royal-purple
      shadow-sm backdrop-blur-sm
      transition-all duration-300
      hover:-translate-x-1 hover:border-sunny-gold
      hover:bg-cream hover:shadow-md
      dark:border-cream/15 dark:bg-deep-purple
      dark:text-cream dark:hover:bg-dark-plum
      dark:hover:border-sunny-gold
      focus-visible:outline-none focus-visible:ring-2
      focus-visible:ring-sunny-gold
    "
  >
    {children}
  </Link>
);

export const Title = ({ en }) => (
  <h2 className="text-3xl">{en}</h2>
);

// Photo
export function Photo({ src, alt = "", className = "" }) {
  const [failed, setFailed] = useState(null);

  return src && failed !== src ? (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(src)}
      className={`object-cover ${className}`}
    />
  ) : (
    <img
      src="/final-logoo.png"
      alt="Tal3a"
      className={`bg-cream object-contain p-2 dark:bg-dark-plum ${className}`}
    />
  );
}

export const Stars = ({ value }) => {
  const t = useTranslations("Profile");
  const locale = useLocale();

  if (value == null) return null;

  return (
    <span
      className="font-bold"
      aria-label={t("rated", { value: digits(value, locale) })}
    >
      <span className="text-sunny-gold" aria-hidden>
        {"★".repeat(Math.max(0, Math.min(5, Math.round(value))))}
      </span>{" "}
      {digits(value, locale)}/{digits(5, locale)}
    </span>
  );
};

// Empty State
export function Empty({ icon, title, text, href, action }) {
  return (
    <div className={`${card} animate-hero-rise mt-6 p-10 text-center`}>
      <p className="animate-photo-float text-6xl" aria-hidden>
        {icon}
      </p>

      <h3 className="mt-4 text-xl">{title}</h3>

      <p className="mx-auto mt-2 max-w-sm text-sm opacity-75">
        {text}
      </p>

      {href && (
        <Link href={href} className={`${btn.gold} mt-5`}>
          {action}
        </Link>
      )}
    </div>
  );
}