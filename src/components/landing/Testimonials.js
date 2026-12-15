
const testimonials = [
  {
    id: 1,
    name: "Mark",
    text: "I love how TAL3A remembers what I like and suggests places that actually match my vibe!",
    image: "mark-photo.jpg",
  },
  {
    id: 2,
    name: "Albert Einstein",
    text: "No more wasting time asking 'Where should we go today?' TAL3A gives me great options in seconds!",
    image: "Albert Einstein-photo.jpg",
  },
  {
    id: 3,
    name: "Magdi Yacoub",
    text: "I've planned several outings with TAL3A. It makes finding new places and organizing plans so easy!",
    image: "Magdi Yacoub-photo.jpg",
  },
];


export default function Testimonials() {
  return (
    <section className="bg-[var(--background)] px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-royal-purple dark:text-sunny-gold">
            REAL EXPERIENCES
          </p>

          <h2 className="font-heading text-3xl font-extrabold text-[var(--foreground)] md:text-5xl">
            What People Say
          </h2>

          <p className="mt-4 text-[var(--foreground)]/70">
            Little moments, unforgettable memories.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl border border-royal-purple/10 bg-white p-7 shadow-card dark:border-cream/10 dark:bg-deep-purple"
            >
              <div className="mb-5 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <h3 className="font-bold text-royal-purple dark:text-sunny-gold">
                  {item.name}
                </h3>
              </div>

              <p className="leading-8 text-[var(--foreground)]/80">
                "{item.text}"
              </p>

              <div className="mt-5 text-sunny-gold">★★★★★</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
