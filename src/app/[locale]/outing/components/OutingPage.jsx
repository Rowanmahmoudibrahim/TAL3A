
"use client";

import { Fragment, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import ModeCards from "./ModeCards";
import InputForm from "./InputForm";
import PlanResult from "./PlanResult";
import { getSpots } from "../lib/spots";
import { buildPlan, SLOT_LABEL } from "../lib/planner";
import { addTalaty } from "@/lib/storage";
import { useRouter } from "@/i18n/navigation";
import "../styles/outing.css";

export default function OutingPage() {
  const t = useTranslations("Outing");
  const router = useRouter();

  const [mode, setMode] = useState("solo");
  const [budget, setBudget] = useState("");
  const [start, setStart] = useState(9);

  const [people, setPeople] = useState([
    { name: "Malak", budget: 500 },
    { name: "Sara", budget: 300 },
    { name: "Omar", budget: 450 },
  ]);

  const [transport, setTransport] = useState("micro");
  const [seed, setSeed] = useState(0);
  const [planned, setPlanned] = useState(false);
  const [toast, setToast] = useState("");

  const resultRef = useRef(null);
  const formRef = useRef(null);

  const spots = useMemo(() => getSpots(), []);

  const effectiveBudget =
    mode === "group"
      ? Math.min(...people.map((p) => Number(p.budget) || 0))
      : Number(budget) || 0;

  const plan = useMemo(
    () =>
      planned
        ? buildPlan({
            mode,
            budget: effectiveBudget,
            start,
            transport,
            seed,
            spots,
          })
        : null,
    [planned, mode, effectiveBudget, start, transport, seed, spots]
  );

  const changeMode = (m) => {
    setMode(m);
    setPlanned(false);
    setSeed(0);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const handlePlan = () => {
    if (mode !== "group" && budget === "") {
      return showToast(t("errors.budgetRequired"));
    }

    setSeed(0);
    setPlanned(true);

    setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  const trip = plan && {
    type: mode,
    budget: effectiveBudget,
    members:
      mode === "group"
        ? people.map((p) => ({
            name: p.name,
            budget: Number(p.budget) || 0,
          }))
        : [],
    stops: plan.stops.map((s) => ({
      time: s.time,
      name: s.name,
      category: SLOT_LABEL[s.slot],
      cost: s.cost,
    })),
    transport: {
      type: plan.transport,
      cost: plan.transportCost,
    },
    spare: plan.spare,
    total: plan.total,
  };

  // draft = saved plan for later, active = "Go now" (opens the live outing in Profile)
  const handleSave = (status = "draft") => {
    const saved = addTalaty({ ...trip, status });
    if (status === "active") router.push(`/profile/${saved[0].id}`);
    else showToast(t("toast.saved"));
  };

  const heroLine1 = t("heroLine1");
  const heroLine2 = t("heroLine2");

  const words = (text, from) =>
    text.split(" ").map((w, i) => (
      <Fragment key={w + i}>
        <span
          className="out-word"
          style={{ animationDelay: `${from + i * 0.12}s` }}
        >
          {w}
        </span>{" "}
      </Fragment>
    ));

  return (
    <div className="w-full min-w-0 overflow-x-clip">

      {/* Hero Section */}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5 md:px-6">

        <section className="pt-10 sm:pt-14 lg:pt-15">
          <h1
            aria-label={`${heroLine1} ${heroLine2}`}
            className="text-3xl font-extrabold leading-[1.2] tracking-tight min-[375px]:text-4xl sm:text-5xl sm:leading-tight md:text-6xl"
          >
            <span className="block break-words">
              {words(heroLine1, 0.1)}
            </span>

            <span className="block break-words text-royal-purple dark:text-sunny-gold">
              {words(heroLine2, 0.6)}
            </span>
          </h1>

          <p
            className="out-rise mt-3 max-w-lg text-sm leading-relaxed text-foreground/70 sm:mt-4 sm:text-base md:text-lg"
            style={{ animationDelay: ".5s" }}
          >
            {t("heroSubtitle")}
          </p>
        </section>
      </div>

      {/* Main Content */}
      <div className="mx-auto w-full max-w-6xl min-w-0 px-4 pb-12 sm:px-5 sm:pb-16 md:px-6 lg:pb-20">

        {/* Mode Selection */}
        <div className="mt-8 min-w-0 sm:mt-10">
          <ModeCards mode={mode} onChange={changeMode} />
        </div>

        {/* Input Form */}
        <div
          ref={formRef}
          className="mt-5 min-w-0 scroll-mt-6 sm:mt-7"
        >
          <InputForm
            mode={mode}
            budget={budget}
            setBudget={setBudget}
            start={start}
            setStart={setStart}
            people={people}
            setPeople={setPeople}
            onPlan={handlePlan}
          />
        </div>

        {/* Plan Result */}
        {plan && (
          <div
            ref={resultRef}
            className="mt-6 min-w-0 scroll-mt-5 sm:mt-8 sm:scroll-mt-6"
          >
            <PlanResult
              mode={mode}
              plan={plan}
              budget={effectiveBudget}
              people={people}
              preferred={transport}
              onTransport={setTransport}
              onShuffle={() => {
                setSeed((prev) => prev + 1);

                if (
                  typeof window !== "undefined" &&
                  window.innerWidth < 1024
                ) {
                  resultRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }}
              onEdit={() =>
                formRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }
              onSave={handleSave}
              trip={trip}
            />
          </div>
        )}

        {/* Disclaimer */}
        <p className="mx-auto mt-8 max-w-2xl px-2 text-center text-xs leading-relaxed text-foreground/60 sm:mt-10 sm:text-sm">
          {t("disclaimer")}
        </p>
      </div>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-32px)] max-w-sm -translate-x-1/2 rounded-2xl border-2 border-sunny-gold bg-deep-purple px-4 py-3 text-center text-sm font-bold text-cream shadow-xl sm:bottom-6 sm:px-6 sm:py-3 sm:text-base"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
