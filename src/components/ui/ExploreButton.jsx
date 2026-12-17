"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function ExploreButton() {
  const t = useTranslations("Footer");

  return (
    <Link
      href="/login"
      className="flex justify-center gap-2 items-center mx-auto shadow-xl text-lg bg-[#EBA52F] backdrop-blur-md lg:font-semibold isolation-auto border-cream before:absolute before:w-full before:transition-all before:duration-700 before:-left-full before:hover:left-0 before:rounded-full before:bg-royal-purple hover:text-cream before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-4 py-2 overflow-hidden border-2 rounded-full group text-deep-purple"
    >
      {t("getStarted")}

      <svg
        className="w-8 h-8 justify-end group-hover:rotate-90 group-hover:bg-cream text-cream ease-linear duration-300 rounded-full border border-deep-purple group-hover:border-none p-2 rotate-45"
        viewBox="0 0 16 19"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04772 0.538408 7.68054 0.928932 8.07107L2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0475 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 8.07107 15.4616 7.04772 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
          className="fill-deep-purple"
        />
      </svg>
    </Link>
  );
}