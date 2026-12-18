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

// الصفحة الرئيسية: بتحتفظ بالـ state وبتربط الأجزاء ببعض
export default function OutingPage() {
  const t = useTranslations("Outing");
  const router = useRouter();

  const [mode, setMode] = useState("solo");           // solo | group | daytrip
  const [budget, setBudget] = useState("");           // الميزانية (فردي / يوم صد رد)
  const [start, setStart] = useState(9);              // وقت الوصول (يوم صد رد)
  const [people, setPeople] = useState([
    { name: "Malak", budget: 500 }, { name: "Sara", budget: 300 }, { name: "Omar", budget: 450 },
  ]);
  const [transport, setTransport] = useState("micro"); // المواصلات المفضلة
  const [seed, setSeed] = useState(0);                 // Shuffle
  const [planned, setPlanned] = useState(false);       // هل اليوزر ضغط Plan my tal3a؟
  const [toast, setToast] = useState("");
  const resultRef = useRef(null);
  const formRef = useRef(null);

  const spots = useMemo(() => getSpots(), []);
  // الجماعي: الخطة بتتبني على أقل ميزانية
  const effectiveBudget =
    mode === "group"
      ? Math.min(...people.map((p) => Number(p.budget) || 0))
      : Number(budget) || 0;

  const plan = useMemo(
    () => (planned ? buildPlan({ mode, budget: effectiveBudget, start, transport, seed, spots }) : null),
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
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  // الشكل اللي بيتحفظ (مريم بتقراه في /profile)
  const trip = plan && {
    type: mode,
    budget: effectiveBudget,
    members:
      mode === "group"
        ? people.map((p) => ({ name: p.name, budget: Number(p.budget) || 0 }))
        : [],
    stops: plan.stops.map((s) => ({
      time: s.time,
      name: s.name,
      category: SLOT_LABEL[s.slot],
      cost: s.cost,
    })),
    transport: { type: plan.transport, cost: plan.transportCost },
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

  // كل كلمة بتظهر بتأخير بسيط عن اللي قبلها
  const words = (text, from) =>
    text.split(" ").map((w, i) => (
      <Fragment key={w + i}>
        <span className="out-word" style={{ animationDelay: `${from + i * 0.12}s` }}>
          {w}
        </span>{" "}
      </Fragment>
    ));

  return (
    <div className="overflow-x-clip">
      <div className="mx-auto max-w-6xl px-5">
        {/* العنوان */}
        <section className="pt-15">
          <h1
            aria-label={`${heroLine1} ${heroLine2}`}
            className="text-4xl leading-tight sm:text-6xl"
          >
            <span className="block">{words(heroLine1, 0.1)}</span>
            <span className="block text-royal-purple dark:text-sunny-gold">
              {words(heroLine2, 0.6)}
            </span>
          </h1>
          <p
            className="out-rise mt-4 max-w-lg text-lg text-foreground/70"
            style={{ animationDelay: ".5s" }}
          >
            {t("heroSubtitle")}
          </p>
        </section>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-20">
        <ModeCards mode={mode} onChange={changeMode} />

        <div ref={formRef} className="scroll-mt-6">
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

        {plan && (
          <div ref={resultRef} className="mt-8 scroll-mt-6">
            <PlanResult
              mode={mode}
              plan={plan}
              budget={effectiveBudget}
              people={people}
              preferred={transport}
              onTransport={setTransport}
              onShuffle={() => {
                setSeed(seed + 1);
                // في الموبايل الزرار تحت والقائمة فوق، فبنطلّع المستخدم لأول الخطة عشان يشوف التغيير
                if (typeof window !== "undefined" && window.innerWidth < 1024) {
                  resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              onEdit={() => formRef.current?.scrollIntoView({ behavior: "smooth" })}
              onSave={handleSave}
              trip={trip}
            />
          </div>
        )}

        <p className="mt-10 text-center text-sm text-foreground/60">
          {t("disclaimer")}
        </p>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl border-2 border-sunny-gold bg-deep-purple px-6 py-3 font-bold text-cream"
        >
          {toast}
        </div>
      )}
    </div>
  );
}