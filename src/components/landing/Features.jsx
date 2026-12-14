import Link from "next/link";

const features = [
  {
    title: "Explore Alex Spots",
    description: "Discover Alexandria's best cafés, sea views, and hidden gems.",
    image: "/find-spot.png",
    href: "/spots",
    destinationLabel: "Go to Spots",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Plan Your Outing",
    description: "Build solo, group, or day-trip plans that fit your budget.",
    image: "/plan-day.png",
    href: "/outing",
    destinationLabel: "Go to Outing",
    className: "",
  },
  {
    title: "Your Tal3a Profile",
    description: "Track your dashboard, rate outings, and save photo memories.",
    image: "/photo memorie.png",
    href: "/profile",
    destinationLabel: "Go to Profile",
    className: "",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-24 bg-[var(--background)] px-6 py-24 lg:px-10"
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
            <Link
              key={feature.href}
              href={feature.href}
              className={`group relative block overflow-hidden rounded-3xl ${feature.className}`}
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

              {/* Destination pill that appears on hover */}
              <div className="absolute right-5 top-5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-4 py-1.5 font-body text-xs font-extrabold text-royal-purple shadow-lg backdrop-blur-sm dark:bg-dark-plum/95 dark:text-sunny-gold">
                  {feature.destinationLabel}
                  <span aria-hidden="true">↗</span>
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h3 className="mb-2 text-2xl font-bold text-white md:text-3xl">
                  {feature.title}
                </h3>

                <p className="text-sm text-white/80 md:text-base">
                  {feature.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}