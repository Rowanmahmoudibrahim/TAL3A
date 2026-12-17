import Icon from "./Icons";

const MODES = [
  { id: "solo", icon: "user", title: "Solo", text: "Just me and my budget" },
  { id: "group", icon: "users", title: "Group", text: "Everyone’s budget, one plan" },
  { id: "daytrip", icon: "train", title: "Day trip", text: "Alex in a day, home by night · صد رد" },
];

// 3 كروت لاختيار نوع الطلعة
export default function ModeCards({ mode, onChange }) {
  return (
    <div role="tablist" aria-label="Outing type" className="my-8 grid gap-4 md:grid-cols-3">
      {MODES.map((m, i) => {
        const on = mode === m.id;
        return (
          <button key={m.id} type="button" role="tab" aria-selected={on} onClick={() => onChange(m.id)}
            style={{ animationDelay: `${0.9 + i * 0.15}s` }}
            className={`out-mode out-card relative flex flex-col gap-2 rounded-card border-2 bg-white p-5 text-left shadow-card transition hover:-translate-y-1 active:scale-[.97] dark:bg-deep-purple ${on ? "border-sunny-gold" : "border-transparent"}`}>
            <span className={`out-ico grid h-14 w-14 place-items-center rounded-2xl ${on ? "bg-sunny-gold text-dark-plum ring-8 ring-sunny-gold/30" : "bg-royal-purple text-white"}`}>
              <Icon name={m.icon} size={28} />
            </span>
            <h3 className="text-xl font-extrabold">{m.title}</h3>
            <p className="text-sm text-foreground/70">{m.text}</p>
          </button>
        );
      })}
    </div>
  );
}
