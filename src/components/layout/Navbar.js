"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import ThemeToggle from "./ThemeToggle";
import LoginButton from "../ui/LoginButton";
import LanguageSwitcher from "./LanguageSwitcher";

const links = [
  { href: "/", key: "home", icon: "home" },
  { href: "/spots", key: "spots", icon: "map" },
  { href: "/outing", key: "outing", icon: "compass" },
  { href: "/profile", key: "profile", icon: "user" },
];

function MenuIcon({ type }) {
  const common = {
    width: 21,
    height: 21,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <svg {...common}>
      {type === "home" && (
        <>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v11h14V9" />
          <path d="M9 20v-7h6v7" />
        </>
      )}
      {type === "user" && (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20a8 8 0 0 1 16 0" />
        </>
      )}
      {type === "compass" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
        </>
      )}
      {type === "map" && (
        <>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      )}
    </svg>
  );
}

export default function Navbar() {
  const t = useTranslations("Navbar");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-royal-purple/10 bg-white/95 shadow-sm backdrop-blur-md dark:border-cream/15 dark:bg-deep-purple/85">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/final-logoo.png"
              alt={t("brand")}
              width={512}
              height={479}
              className="h-11 w-auto"
            />

            <span className="hidden font-heading text-2xl font-extrabold text-royal-purple sm:inline dark:text-sunny-gold">
              {t("brand")}
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-10 md:flex">
            {links.map((link, i) => (
              <li
                key={link.href}
                className="animate-nav-wave"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <Link
                  href={link.href}
                  className="font-body text-[17px] font-extrabold text-royal-purple transition hover:text-deep-purple dark:text-cream dark:hover:text-sunny-gold"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            {/* اللغة: تظهر في الشريط للشاشات المتوسطة وفوق فقط */}
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>

            <LoginButton />

            <button
              onClick={() => setOpen(true)}
              aria-label={t("openMenu")}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-button text-royal-purple transition hover:bg-royal-purple/10 md:hidden dark:text-cream dark:hover:bg-cream/10"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-dark-plum/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Floating Mobile Menu */}
      <aside
        aria-hidden={!open}
        className={`fixed right-4 top-1/2 z-[70] flex max-h-[75vh] w-72 max-w-[85%] -translate-y-1/2 flex-col overflow-y-auto rounded-2xl border border-royal-purple/15 bg-white shadow-2xl transition-all duration-300 ease-out md:hidden dark:border-cream/15 dark:bg-deep-purple ${
          open
            ? "translate-x-0 opacity-100"
            : "pointer-events-none translate-x-[120%] opacity-0"
        }`}
      >
        {/* Menu Header */}
        <div className="flex items-center justify-between border-b border-royal-purple/10 px-5 py-4 dark:border-cream/15">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt={t("brand")}
              width={512}
              height={479}
              className="h-9 w-auto"
            />

            <span className="font-heading text-xl font-extrabold text-royal-purple dark:text-sunny-gold">
              {t("brand")}
            </span>
          </div>

          <button
            onClick={() => setOpen(false)}
            aria-label={t("closeMenu")}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-royal-purple transition hover:bg-royal-purple/10 dark:text-cream dark:hover:bg-cream/10"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Menu Links */}
        <ul className="flex flex-col gap-2 p-4">
          {links.map((link, i) => (
            <li
              key={link.href}
              style={{
                transitionDelay: open ? `${i * 70}ms` : "0ms",
              }}
              className={`transition-all duration-300 ${
                open
                  ? "translate-x-0 opacity-100"
                  : "translate-x-5 opacity-0"
              }`}
            >
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-3 font-body text-base font-extrabold text-royal-purple transition hover:bg-royal-purple/10 hover:text-deep-purple dark:text-cream dark:hover:bg-cream/10 dark:hover:text-sunny-gold"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-purple/10 text-royal-purple dark:bg-cream/10 dark:text-sunny-gold">
                  <MenuIcon type={link.icon} />
                </span>

                {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Language */}
        <div className="px-4 pb-4">
          <div className="flex items-center justify-between rounded-xl bg-royal-purple/5 px-3 py-2 dark:bg-cream/5">
            <span className="font-body text-sm font-extrabold text-royal-purple dark:text-cream">
              {t("language")}
            </span>
            <LanguageSwitcher />
          </div>
        </div>

        {/* Menu Footer */}
        <div className="border-t border-royal-purple/10 px-5 py-4 dark:border-cream/15">
          <p className="text-center font-body text-xs leading-relaxed text-royal-purple/70 dark:text-cream/70">
            {t("tagline")}
          </p>
        </div>
      </aside>
    </>
  );
}