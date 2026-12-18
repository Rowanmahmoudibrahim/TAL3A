
"use client";

import { useTranslations } from "next-intl";
import Icon from "./Icons";
import { formatTime } from "../lib/planner";

const CARD =
  "out-rise mx-auto w-full max-w-2xl min-w-0 rounded-card bg-white p-4 shadow-card dark:bg-deep-purple sm:p-6";

const FIELD =
  "min-w-0 w-full rounded-xl border border-royal-purple/20 bg-royal-purple/5 px-3 py-2.5 text-sm outline-none transition focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 dark:border-cream/20 dark:bg-cream/10 sm:text-base";

const TIMES = Array.from({ length: 25 }, (_, i) => 7 + i / 2);

export default function InputForm({
  mode,
  budget,
  setBudget,
  start,
  setStart,
  people,
  setPeople,
  onPlan,
}) {
  const t = useTranslations("Outing.form");

  const update = (i, key, value) =>
    setPeople(
      people.map((p, j) =>
        j === i ? { ...p, [key]: value } : p
      )
    );

  const lowest = Math.min(
    ...people.map((p) => Number(p.budget) || 0)
  );

  return (
    <div className={CARD}>

      {/* Group Form */}
      {mode === "group" ? (
        <>
          <h2 className="text-xl font-extrabold sm:text-2xl">
            {t("groupTitle")}
          </h2>

          <p className="mb-4 mt-1 text-xs leading-relaxed text-foreground/70 sm:text-sm">
            {t("groupSubtitle")}
          </p>

          {/* People List */}
          <div className="space-y-3">
            {people.map((p, i) => (
              <div
                key={i}
                className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(75px,100px)_36px] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_120px_40px] sm:gap-3"
              >
                <input
                  className={FIELD}
                  value={p.name}
                  aria-label={t("nameLabel")}
                  placeholder={t("nameLabel")}
                  onChange={(e) =>
                    update(i, "name", e.target.value)
                  }
                />

                <input
                  className={`${FIELD} px-2 text-center`}
                  type="number"
                  inputMode="numeric"
                  min="0"
                  value={p.budget}
                  aria-label={t("budgetLabel")}
                  onChange={(e) =>
                    update(i, "budget", e.target.value)
                  }
                />

                <button
                  type="button"
                  aria-label={t("removePerson")}
                  disabled={people.length <= 2}
                  onClick={() =>
                    setPeople(
                      people.filter((_, j) => j !== i)
                    )
                  }
                  className="grid h-10 w-9 shrink-0 place-items-center rounded-xl border border-royal-purple/20 text-sm font-bold text-royal-purple transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:border-cream/20 dark:text-cream sm:h-11 sm:w-10"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Add Person */}
          <button
            type="button"
            onClick={() =>
              setPeople([
                ...people,
                {
                  name: t("defaultFriend", {
                    number: people.length + 1,
                  }),
                  budget: 300,
                },
              ])
            }
            className="mt-3 inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-bold text-royal-purple transition hover:bg-royal-purple/10 dark:text-sunny-gold"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-royal-purple/10 text-lg dark:bg-cream/10">
              +
            </span>
            {t("addPerson")}
          </button>

          {/* Lowest Budget */}
          <p className="mt-3 rounded-xl bg-royal-purple/10 p-3 text-xs leading-relaxed dark:bg-cream/10 sm:text-sm">
            {t("lowestBudget", {
              amount: `${t("currency")} ${lowest}`,
            })}
          </p>
        </>
      ) : (
        <>
          {/* Solo / Daytrip Form */}
          <h2 className="text-xl font-extrabold sm:text-2xl">
            {mode === "solo"
              ? t("soloTitle")
              : t("dayTitle")}
          </h2>

          <p className="mb-4 mt-1 text-xs leading-relaxed text-foreground/70 sm:text-sm">
            {t("budgetSubtitle")}
          </p>

          {/* Budget Input */}
          <label className="flex min-w-0 items-center gap-2 rounded-2xl border-2 border-royal-purple bg-royal-purple/5 px-3 py-3 transition focus-within:ring-4 focus-within:ring-royal-purple/25 dark:border-sunny-gold dark:bg-cream/10 sm:gap-3 sm:px-4">
            <input
              type="number"
              inputMode="numeric"
              min="0"
              step="10"
              placeholder="0"
              value={budget}
              aria-label={t("budgetInputLabel")}
              onChange={(e) =>
                setBudget(e.target.value)
              }
              className="w-full min-w-0 bg-transparent text-4xl font-extrabold text-royal-purple outline-none placeholder:text-royal-purple/30 dark:text-sunny-gold dark:placeholder:text-sunny-gold/30 sm:text-5xl"
            />

            <span className="shrink-0 text-sm font-extrabold text-foreground/60 sm:text-base">
              {t("currency")}
            </span>
          </label>

          {/* Arrival Time */}
          {mode === "daytrip" && (
            <>
              <p className="mb-2 mt-4 text-sm font-semibold text-foreground/70">
                {t("arrivePrompt")}
              </p>

              <select
                className={`${FIELD} cursor-pointer`}
                value={start}
                onChange={(e) =>
                  setStart(Number(e.target.value))
                }
              >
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

      {/* Submit Button */}
      <button
        type="button"
        onClick={onPlan}
        className="out-shine out-pulse mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-royal-purple to-deep-purple px-4 py-3.5 text-base font-extrabold text-white transition hover:brightness-110 active:scale-[.97] sm:mt-6 sm:px-6 sm:py-4 sm:text-lg"
      >
        <Icon name="sparkles" size={20} />
        {t("submit")}
      </button>
    </div>
  );
}
