"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function ExploreButton() {
  const t = useTranslations("Footer");

  return (
    <Link
      href="/login"
      className="group relative z-30 isolate mx-auto flex items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-cream bg-[#EBA52F] px-4 py-2 text-lg text-deep-purple shadow-xl backdrop-blur-md transition-colors duration-300 hover:text-cream focus-visible:text-cream touch-manipulation before:pointer-events-none before:absolute before:inset-y-0 before:-left-full before:z-0 before:w-full before:rounded-full before:bg-royal-purple before:transition-transform before:duration-500 before:ease-out hover:before:translate-x-full group-active:before:translate-x-full group-active:text-cream lg:font-semibold"
    >
      <span className="relative z-10">{t("getStarted")}</span>

      <svg
        className="relative z-10 h-8 w-8 shrink-0 rotate-45 rounded-full border border-deep-purple p-2 transition-all duration-300 ease-linear group-hover:rotate-90 group-hover:border-none group-hover:bg-cream group-active:rotate-90 group-active:border-none group-active:bg-cream"
        viewBox="0 0 16 19"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04772 0.538408 7.68054 0.928932 8.07107L2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0475 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04772 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
          className="fill-deep-purple"
        />
      </svg>
    </Link>
  );
}