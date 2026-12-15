"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const t = useTranslations("Navbar");
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={t("toggleTheme")}
      title={t("toggleTheme")}
className="flex h-9 w-9 items-center justify-center rounded-xl border border-royal-purple/25 bg-royal-purple/10 text-royal-purple transition hover:bg-royal-purple/20 sm:h-11 sm:w-11 dark:border-cream/25 dark:bg-cream/10 dark:text-sunny-gold dark:hover:bg-cream/20"    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[18px] w-[18px] sm:h-5 sm:w-5"
      >
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41-1.41" />
          </>
        ) : (
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        )}
      </svg>
    </button>
  );
}