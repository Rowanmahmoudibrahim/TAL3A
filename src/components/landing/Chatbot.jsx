"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { spotsData } from "@/data/spotsData";

const GAP = 16; // space kept between the widget and the footer, in px

// Looks for spots whose name, category or area share a word with the message.
function findSpots(text, isArabic) {
  const words = text.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? [];
  return spotsData
    .map((spot) => {
      const haystack = [
        spot.name, spot.nameAr, spot.category, spot.categoryAr, spot.district, spot.districtAr,
        ...(spot.moods ?? []), ...(spot.interests ?? []),
      ].join(" ").toLowerCase();
      return { spot, score: words.filter((w) => haystack.includes(w)).length };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ spot }) => (isArabic && spot.nameAr ? spot.nameAr : spot.name));
}

export default function Chatbot() {
  const t = useTranslations("Chatbot");
  const isArabic = useLocale() === "ar";
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([]); // the welcome message is added from translations, not stored
  const [lift, setLift] = useState(0); // keeps the widget above the footer
  const listRef = useRef(null);
  const inputRef = useRef(null);

  // Stay fixed to the screen, but never sit on top of the footer.
  useEffect(() => {
    let frame;
    const update = () => {
      const footer = document.querySelector("footer");
      const top = footer?.getBoundingClientRect().top ?? Infinity;
      setLift(Math.max(0, window.innerHeight - top));
    };
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  const send = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const found = findSpots(text, isArabic);
    setMessages((m) => [
      ...m,
      { from: "user", text },
      { from: "bot", text: found.length ? t("replyFound", { names: found.join(isArabic ? "، " : ", ") }) : t("replyNone"), link: true },
    ]);
    setDraft("");
  };

  const bubble = "max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-6";
  const bot = `${bubble} self-start border border-royal-purple/15 bg-cream text-dark-plum dark:border-cream/10 dark:bg-dark-plum dark:text-cream`;

  return (
    <div
      style={{ bottom: `${lift + GAP}px` }}
      className="pointer-events-none fixed end-4 z-50 flex flex-col items-end gap-3 sm:end-6"
    >
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={t("title")}
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            style={{ maxHeight: `max(16rem, calc(100svh - ${lift + GAP}px - 6rem))` }}
            className="pointer-events-auto flex w-[calc(100vw-2rem)] max-w-sm origin-bottom-right flex-col overflow-hidden rounded-card border border-royal-purple/20 bg-white shadow-card rtl:origin-bottom-left dark:border-cream/10 dark:bg-deep-purple sm:w-96"
          >
            <header className="flex items-center gap-3 bg-royal-purple px-4 py-3 text-white">
              <Image src="/final-logoo.png" alt="" width={40} height={40} className="size-10 rounded-full bg-white object-contain p-0.5" />
              <div className="min-w-0 flex-1">
                <h2 className="truncate font-heading text-lg leading-tight">{t("title")}</h2>
                <p className="truncate text-xs font-semibold opacity-85">{t("subtitle")}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label={t("close")}
                className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-dark-plum/70 transition hover:bg-dark-plum">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </header>

            <div ref={listRef} aria-live="polite" className="flex min-h-40 flex-1 flex-col gap-3 overflow-y-auto p-4">
              <p className={bot}>{t("welcome")}</p>
              {messages.map((m, i) =>
                m.from === "user" ? (
                  <p key={i} className={`${bubble} self-end break-words bg-royal-purple text-white`}>{m.text}</p>
                ) : (
                  <div key={i} className={bot}>
                    <p>{m.text}</p>
                    <Link href="/spots" className="mt-2 inline-block font-bold text-royal-purple underline dark:text-sunny-gold">{t("browse")}</Link>
                  </div>
                )
              )}
            </div>

            <form onSubmit={send} className="flex items-center gap-2 border-t border-royal-purple/15 p-3 dark:border-cream/10">
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={200}
                placeholder={t("placeholder")}
                aria-label={t("placeholder")}
                className="min-w-0 flex-1 rounded-full border border-royal-purple/20 bg-cream px-4 py-2.5 text-sm text-dark-plum outline-none placeholder:text-dark-plum/55 focus:border-royal-purple dark:border-cream/15 dark:bg-dark-plum dark:text-cream dark:placeholder:text-cream/55 dark:focus:border-sunny-gold"
              />
              <button type="submit" aria-label={t("send")} disabled={!draft.trim()}
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-sunny-gold text-dark-plum transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 rtl:-scale-x-100">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 20.5v-6.8l9-1.7-9-1.7V3.5L22 12z" /></svg>
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? t("close") : t("open")}
        className="pointer-events-auto flex size-14 cursor-pointer items-center justify-center rounded-2xl border-2 border-sunny-gold bg-royal-purple text-sunny-gold shadow-card transition hover:-translate-y-1 dark:bg-dark-plum"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12z" /><path d="M9 11h6M9 14h4" />
        </svg>
      </button>
    </div>
  );
}
