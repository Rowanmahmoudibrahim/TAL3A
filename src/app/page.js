import Image from "next/image";
import Link from "next/link";
import Features from "@/components/landing/Features";

const sidePhotos = [
  // يسار الكتابة (4 صور)
  {
    src: "/Alex1.png",
    alt: "Alexandria spot 1",
    className:
      "left-[1.5%] top-[5%] h-32 w-32 sm:h-40 sm:w-40 lg:left-[2%] lg:top-[6%] lg:h-48 lg:w-48 -rotate-6",
    enterDelay: "100ms",
    floatDelay: "0s",
  },
  {
    src: "/Alex2.png",
    alt: "Alexandria spot 2",
    className:
      "left-[12%] top-[37%] h-40 w-40 sm:h-48 sm:w-48 lg:left-[12%] lg:top-[25%] lg:h-56 lg:w-56 rotate-6",
    enterDelay: "180ms",
    floatDelay: "-1.2s",
  },
  {
    src: "/Alex3.png",
    alt: "Alexandria spot 3",
    className:
      "left-[1.5%] top-[56%] h-28 w-28 sm:h-36 sm:w-36 lg:left-[2%] lg:top-[50%] lg:h-40 lg:w-40 rotate-6",
    enterDelay: "260ms",
    floatDelay: "-2.1s",
  },
  {
    src: "/Alex4.png",
    alt: "Alexandria spot 4",
    className:
      "left-[10%] bottom-[2.5%] h-32 w-32 sm:h-40 sm:w-40 lg:left-[10%] lg:bottom-[13%] lg:h-44 lg:w-44 -rotate-6",
    enterDelay: "340ms",
    floatDelay: "-3.0s",
  },

  // يمين الكتابة (4 صور)
  {
    src: "/Alex5.png",
    alt: "Alexandria spot 5",
    className:
      "right-[2%] top-[6%] h-32 w-32 sm:h-40 sm:w-40 lg:right-[4%] lg:top-[7%] lg:h-48 lg:w-48 rotate-6",
    enterDelay: "140ms",
    floatDelay: "-0.7s",
  },
  {
    src: "/Alex6.png",
    alt: "Alexandria spot 6",
    className:
      "right-[12%] top-[38%] h-40 w-40 sm:h-48 sm:w-48 lg:right-[16%] lg:top-[20%] lg:h-56 lg:w-56 -rotate-6",
    enterDelay: "220ms",
    floatDelay: "-1.8s",
  },
  // صورة 8 - فوق صورة 7 ومائلة بدون قلب أفقي
  {
    src: "/Alex8.png",
    alt: "Alexandria spot 8",
    className:
      "z-20 right-[13%] bottom-[3.5%] h-36 w-36 sm:h-40 sm:w-40 lg:right-[18%] lg:bottom-[10%] lg:h-44 lg:w-44 rotate-12",
    enterDelay: "280ms",
    floatDelay: "-2.3s",
  },
  // صورة 7 - تحت صورة 8
  {
    src: "/Alex7.png",
    alt: "Alexandria spot 7",
    className:
      "z-10 right-[1.5%] bottom-[5%] h-36 w-36 sm:h-44 sm:w-44 lg:right-[6%] lg:bottom-[23%] lg:h-52 lg:w-52 rotate-6",
    enterDelay: "300ms",
    floatDelay: "-2.7s",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate flex min-h-[96vh] items-center justify-center overflow-hidden px-6 py-24">
        {/* خلفية الغروب والمراكب */}
        <Image
          src="/sea-photo.png"
          alt="Alexandria sunset boats on the sea"
          fill
          priority
          className="object-cover object-center opacity-85 dark:opacity-70"
        />

        {/* طبقة باهتة ناعمة تحافظ على وضوح النصوص وتبرز البحر */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-cream/55 via-cream/45 to-cream/85 dark:from-dark-plum/60 dark:via-dark-plum/50 dark:to-dark-plum/90"
        />

        {/* 8 صور مربعة بأحجام مختلفة متوزعة حوالين الكتابة مع حركة طفيفة مستمرة */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        >
          {sidePhotos.map((photo) => (
            <div
              key={photo.src}
              style={{ animationDelay: photo.enterDelay }}
              className={`animate-hero-rise absolute ${photo.className}`}
            >
              <div
                style={{ animationDelay: photo.floatDelay }}
                className="animate-photo-float relative h-full w-full overflow-hidden rounded-2xl border-2 border-cream/85 bg-cream/70 p-1 shadow-card backdrop-blur-[2px] transition duration-500 hover:scale-105 dark:border-cream/15 dark:bg-dark-plum/70"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 200px, 260px"
                  className="rounded-xl object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* الكتابة والأزرار في المنتصف */}
        <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center text-center">
          <h1
            style={{ animationDelay: "80ms" }}
            className="animate-hero-rise mb-6 font-heading text-4xl font-extrabold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl"
          >
            <span className="block whitespace-nowrap">Alex Is Calling...</span>
            <span className="mt-2 block text-royal-purple dark:text-sunny-gold">
              Let's Make It
            </span>
            <span className="mt-2 block">TAL3A!</span>
          </h1>

          <p
            style={{ animationDelay: "200ms" }}
            className="animate-hero-rise mb-9 max-w-md text-base leading-8 text-[var(--foreground)]/85 sm:text-lg"
          >
            Find your vibe. Choose your spot. Enjoy the moment.
          </p>

          <div
            style={{ animationDelay: "320ms" }}
            className="animate-hero-rise flex flex-wrap justify-center gap-3 sm:gap-4"
          >
            <Link
              href="/spots"
              className="rounded-xl bg-royal-purple px-7 py-3.5 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-deep-purple sm:px-8 sm:py-4"
            >
              Let's Go!
            </Link>

            <a
              href="#features"
              className="rounded-xl border-2 border-royal-purple bg-cream/80 px-7 py-3.5 font-bold text-royal-purple backdrop-blur-sm transition duration-300 hover:bg-royal-purple hover:text-white dark:border-sunny-gold dark:bg-dark-plum/80 dark:text-sunny-gold dark:hover:bg-sunny-gold dark:hover:text-dark-plum sm:px-8 sm:py-4"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Features />
    </>
  );
}