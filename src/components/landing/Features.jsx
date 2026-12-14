const features = [
  {
    number: "01",
    title: "Find Your Spot",
    description: "Discover places worth going to.",
    image: "/find-spot.png",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    number: "02",
    title: "Plan Your Day",
    description: "Make every detail count.",
    image: "/plan-day.png",
    className: "",
  },
  {
    number: "03",
    title: "Stay on Budget",
    description: "Good times, smarter spending.",
    image: "/budget.png",
    className: "",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-[var(--background)] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-royal-purple dark:text-sunny-gold">
            THE TAL3A EXPERIENCE
          </p>
          <h2 className="font-heading text-2xl font-extrabold leading-tight text-[var(--foreground)] md:text-5xl lg:text-6xl">
            <span className="whitespace-nowrap">Your Next Favorite Day</span>

            <span className="block text-royal-purple dark:text-sunny-gold">
              Starts Here.
            </span>
          </h2>
        </div>

        <div className="grid auto-rows-[240px] gap-5 md:grid-cols-3 md:auto-rows-[260px]">
          {features.map((feature) => (
            <div
              key={feature.number}
              className={`group relative overflow-hidden rounded-3xl ${feature.className}`}
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <span className="mb-3 block text-sm font-semibold text-sunny-gold">
                  {feature.number}
                </span>

                <h3 className="mb-2 text-2xl font-bold text-white md:text-3xl">
                  {feature.title}
                </h3>

                <p className="text-sm text-white/80 md:text-base">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
