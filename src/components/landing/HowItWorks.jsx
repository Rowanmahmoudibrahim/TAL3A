
const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Explore places and find the perfect spot for your next outing.",
    color: "bg-royal-purple",
  },
  {
    number: "02",
    title: "Plan",
    description: "Bring your ideas together and organize your day your way.",
    color: "bg-alex-blue",
  },
  {
    number: "03",
    title: "Enjoy!",
    description: "Get together, go out, and turn your plans into great memories.",
    color: "bg-sunny-gold",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[var(--background)] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-royal-purple dark:text-sunny-gold">
            SIMPLE AS 1, 2, 3
          </p>

          <h2 className="font-heading text-3xl font-extrabold leading-tight text-[var(--foreground)] md:text-5xl lg:text-6xl">
            Three Steps.
            <span className="block text-royal-purple dark:text-sunny-gold">
              One Great Day.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[var(--foreground)] opacity-70">
            From a simple idea to an unforgettable outing.
            Here's how TAL3A makes it happen.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group relative rounded-3xl border border-black/5 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-white/10 dark:bg-white/5"
            >
              <div
                className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl ${step.color} text-2xl font-extrabold text-white transition duration-300 group-hover:rotate-6`}
              >
                {step.number}
              </div>

              <h3 className="mb-4 font-heading text-2xl font-bold text-[var(--foreground)]">
                {step.title}
              </h3>

              <p className="text-base leading-8 text-[var(--foreground)] opacity-70">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
