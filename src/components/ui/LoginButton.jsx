"use client";

import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function LoginButton() {
  const t = useTranslations("Navbar");
  const pathname = usePathname();

  // بيبقى true لو إحنا في صفحة البروفايل (حتى مع /ar/profile أو /en/profile)
  const isProfilePage = pathname.endsWith("/profile");

  // لو في صفحة البروفايل: أيقونة البروفايل
  if (isProfilePage) {
    return (
      <Link
        href="/profile"
        aria-label={t("profile")}
        title={t("profile")}
className="flex h-9 w-9 items-center justify-center rounded-xl border border-royal-purple/25 bg-royal-purple/10 text-royal-purple transition hover:bg-royal-purple/20 sm:h-11 sm:w-11 dark:border-cream/25 dark:bg-cream/10 dark:text-sunny-gold dark:hover:bg-cream/20"      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-[18px] w-[18px] sm:h-5 sm:w-5"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20a8 8 0 0 1 16 0" />
        </svg>
      </Link>
    );
  }

  // في أي صفحة تانية: زرار Login
  return (
    <Link
      href="/login"
      aria-label={t("login")}
      title={t("login")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-royal-purple p-0 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-deep-purple dark:bg-sunny-gold dark:text-dark-plum dark:hover:bg-sunny-gold sm:h-auto sm:w-auto sm:px-6 sm:py-3"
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
        className="h-4 w-4 sm:hidden"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </svg>

      <span className="hidden font-body text-sm font-bold sm:inline">
        {t("login")}
      </span>
    </Link>
  );
}