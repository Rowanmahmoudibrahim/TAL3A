"use client";

import { useTranslations } from "next-intl";
import Icon from "./Icons";
import { formatTime } from "../lib/planner";

const CARD = "mx-auto w-full max-w-2xl rounded-card bg-white p-6 shadow-card dark:bg-deep-purple out-rise";
const FIELD = "w-full rounded-xl border border-royal-purple/20 bg-royal-purple/5 px-3 py-2 dark:border-cream/20 dark:bg-cream/10";
const TIMES = Array.from({ length: 25 }, (_, i) => 7 + i / 2); // 07:00 → 19:00

// فورم الإدخال: فردي / يوم صد رد = ميزانية (+ وقت الوصول) | جماعي = أسماء وميزانيات
export default function InputForm({ mode, budget, setBudget, start, setStart, people, setPeople, onPlan }) {
  const t = useTranslations("Outing.form");
  const update = (i, key, value) => setPeople(people.map((p, j) => (j === i ? { ...p, [key]: value } : p)));
  const lowest = Math.min(...people.map((p) => Number(p.budget) || 0));

  return (
    <div className={CARD}>
      {mode === "group" ? (
        <>
          <h2 className="text-2xl font-extrabold">{t("groupTitle")}</h2>
          <p className="mb-4 text-sm text-foreground/70">{t("groupSubtitle")}</p>
          {people.map((p, i) => (
            <div key={i} className="mb-2 grid grid-cols-[1fr_110px_38px] gap-2">
              <input
                className={FIELD}
                value={p.name}
                aria-label={t("nameLabel")}
                onChange={(e) => update(i, "name", e.target.value)}
              />
              <input
                className={FIELD}
                type="number"
                min="0"
                value={p.budget}
                aria-label={t("budgetLabel")}
                onChange={(e) => update(i, "budget", e.target.value)}
              />
              <button
                type="button"
                aria-label={t("removePerson")}
                disabled={people.length <= 2}
                onClick={() => setPeople(people.filter((_, j) => j !== i))}
                className="rounded-xl border border-royal-purple/20 disabled:opacity-40 dark:border-cream/20"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setPeople([
                ...people,
                { name: t("defaultFriend", { number: people.length + 1 }), budget: 300 },
              ])
            }
            className="py-2 font-bold text-royal-purple dark:text-sunny-gold"
          >
            {t("addPerson")}
          </button>
          <p className="mt-3 rounded-xl bg-royal-purple/10 p-3 text-sm dark:bg-cream/10">
            {t("lowestBudget", { amount: `${t("currency")} ${lowest}` })}
          </p>
        </>
      ) : (
        <>
          <h2 className="text-2xl font-extrabold">
            {mode === "solo" ? t("soloTitle") : t("dayTitle")}
          </h2>
          <p className="mb-4 text-sm text-foreground/70">{t("budgetSubtitle")}</p>
          <label className="flex items-baseline gap-3 rounded-2xl border-2 border-royal-purple bg-royal-purple/5 px-4 py-2 focus-within:ring-4 focus-within:ring-royal-purple/25 dark:border-sunny-gold dark:bg-cream/10">
            <input
              type="number"
              inputMode="numeric"
              min="0"
              step="10"
              placeholder="0"
              value={budget}
              aria-label={t("budgetInputLabel")}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full min-w-0 bg-transparent text-5xl font-extrabold text-royal-purple outline-none dark:text-sunny-gold"
            />
            <span className="font-extrabold text-foreground/60">{t("currency")}</span>
          </label>
          {mode === "daytrip" && (
            <>
              <p className="mb-2 mt-4 text-sm text-foreground/70">{t("arrivePrompt")}</p>
              <select className={FIELD} value={start} onChange={(e) => setStart(Number(e.target.value))}>
                {TIMES.map((h) => (
                  <option key={h} value={h}>
                    {formatTime(h * 60)}
                  </option>
                ))}
              </select>
            </>
          )}
        </>
      )}
      <button
        type="button"
        onClick={onPlan}
        className="out-shine out-pulse mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-royal-purple to-deep-purple px-6 py-4 text-lg font-extrabold text-white transition active:scale-95"
      >
        <Icon name="sparkles" size={20} /> {t("submit")}
      </button>
    </div>
  );
}