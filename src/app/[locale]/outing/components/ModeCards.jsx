
"use client";

import { useTranslations } from "next-intl";
import Icon from "./Icons";

const MODES = [
  { id: "solo", icon: "user" },
  { id: "group", icon: "users" },
  { id: "daytrip", icon: "train" },
];

export default function ModeCards({ mode, onChange }) {
  const t = useTranslations("Outing.modes");

  return (
    <div
      role="tablist"
      aria-label={t("tablistLabel")}
      className="my-6 grid min-w-0 grid-cols-1 gap-3 sm:my-8 sm:grid-cols-3 sm:gap-4"
    >
      {MODES.map((m, i) => {
        const on = mode === m.id;

        return (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(m.id)}
            style={{ animationDelay: `${0.9 + i * 0.15}s` }}
            className={`out-mode out-card group relative flex min-w-0 flex-row items-center gap-4 rounded-card border-2 bg-white p-4 text-start shadow-card transition duration-300 hover:-translate-y-1 active:scale-[.97] dark:bg-deep-purple sm:flex-col sm:items-start sm:gap-3 sm:p-4 md:p-5 ${
              on
                ? "border-sunny-gold"
                : "border-transparent hover:border-royal-purple/30 dark:hover:border-sunny-gold/40"
            }`}
          >
            <span
              className={`out-ico grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-all duration-300 sm:h-14 sm:w-14 ${
                on
                  ? "bg-sunny-gold text-dark-plum ring-4 ring-sunny-gold/30 sm:ring-8"
                  : "bg-royal-purple text-white group-hover:scale-105"
              }`}
            >
              <Icon name={m.icon} size={26} />
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="break-words text-base font-extrabold sm:text-lg md:text-xl">
                {t(`${m.id}.title`)}
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-foreground/70 sm:text-sm">
                {t(`${m.id}.text`)}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
