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
      className="rounded-lg border-2 border-royal-purple px-5 py-2.5 text-sm font-bold text-royal-purple transition hover:bg-royal-purple hover:text-white dark:border-sunny-gold dark:text-sunny-gold dark:hover:bg-sunny-gold dark:hover:text-dark-plum"
    >
      {locale === "ar" ? "EN" : "Arabic"}
    </button>
  );
}