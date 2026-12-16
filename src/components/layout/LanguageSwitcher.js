"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function switchLanguage() {
    const nextLocale = locale === "ar" ? "en" : "ar";
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <button
      onClick={switchLanguage}
      aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
      title={locale === "ar" ? "English" : "العربية"}
      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-royal-purple/25 bg-royal-purple/10 px-3 text-sm font-bold text-royal-purple transition hover:bg-royal-purple/20 sm:h-11 sm:px-4 dark:border-cream/25 dark:bg-cream/10 dark:text-cream dark:hover:bg-cream/20"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>

      <span>{locale === "ar" ? "EN" : "عربي"}</span>
    </button>
  );
}
