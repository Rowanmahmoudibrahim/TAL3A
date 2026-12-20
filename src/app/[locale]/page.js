import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Features from "@/components/landing/Features";
import Testimonials from "@/components/landing/Testimonials";

/* ---------- Tablet + Desktop (sm and up): scattered photos, like your original ---------- */
const sidePhotos = [
  // Left side
  {
    src: "/Alex1.png",
    alt: "Alexandria spot 1",
    className:
      "sm:left-[2%] sm:top-[6%] sm:h-28 sm:w-28 lg:left-[2%] lg:top-[6%] lg:h-48 lg:w-48 -rotate-6",
    enterDelay: "100ms",
    floatDelay: "0s",
  },
  {
    src: "/Alex2.png",
    alt: "Alexandria spot 2",
    className:
      "sm:left-[5%] sm:top-[32%] sm:h-36 sm:w-36 lg:left-[12%] lg:top-[25%] lg:h-56 lg:w-56 rotate-6",
    enterDelay: "180ms",
    floatDelay: "-1.2s",
  },
  {
    src: "/Alex3.png",
    alt: "Alexandria spot 3",
    className:
      "sm:left-[2%] sm:top-[65%] sm:h-24 sm:w-24 lg:left-[2%] lg:top-[50%] lg:h-40 lg:w-40 rotate-6",
    enterDelay: "260ms",
    floatDelay: "-2.1s",
  },
  {
    src: "/Alex4.png",
    alt: "Alexandria spot 4",
    className:
      "sm:left-[10%] sm:bottom-[3%] sm:h-32 sm:w-32 lg:left-[10%] lg:bottom-[13%] lg:h-44 lg:w-44 -rotate-6",
    enterDelay: "340ms",
    floatDelay: "-3.0s",
  },

  // Right side
  {
    src: "/Alex5.png",
    alt: "Alexandria spot 5",
    className:
      "sm:right-[2%] sm:top-[6%] sm:h-28 sm:w-28 lg:right-[4%] lg:top-[7%] lg:h-48 lg:w-48 rotate-6",
    enterDelay: "140ms",
    floatDelay: "-0.7s",
  },
  {
    src: "/Alex6.png",
    alt: "Alexandria spot 6",
    className:
      "sm:right-[5%] sm:top-[32%] sm:h-36 sm:w-36 lg:right-[16%] lg:top-[20%] lg:h-56 lg:w-56 -rotate-6",
    enterDelay: "220ms",
    floatDelay: "-1.8s",
  },
  {
    src: "/Alex8.png",
    alt: "Alexandria spot 8",
    className:
      "z-20 sm:right-[13%] sm:bottom-[3.5%] sm:h-32 sm:w-32 lg:right-[18%] lg:bottom-[10%] lg:h-44 lg:w-44 rotate-12",
    enterDelay: "280ms",
    floatDelay: "-2.3s",
  },
  {
    src: "/Alex7.png",
    alt: "Alexandria spot 7",
    className:
      "sm:right-[1.5%] sm:bottom-[5%] sm:h-32 sm:w-32 lg:right-[6%] lg:bottom-[23%] lg:h-52 lg:w-52 rotate-6",
    enterDelay: "300ms",
    floatDelay: "-2.7s",
  },
];

/* ---------- Mobile only (below sm): a row of photos above the text and a row below ---------- */
const mobileTopRow = [
  { src: "/Alex1.png", alt: "Alexandria spot 1", className: "-rotate-6 z-10", enterDelay: "100ms", floatDelay: "0s" },
  { src: "/Alex2.png", alt: "Alexandria spot 2", className: "rotate-3 z-20 mt-4", enterDelay: "180ms", floatDelay: "-1.2s" },
  { src: "/Alex5.png", alt: "Alexandria spot 5", className: "rotate-6 z-10", enterDelay: "260ms", floatDelay: "-2.1s" },
];

const mobileBottomRow = [
  { src: "/Alex6.png", alt: "Alexandria spot 6", className: "rotate-6 z-10", enterDelay: "400ms", floatDelay: "-0.7s" },
  { src: "/Alex3.png", alt: "Alexandria spot 3", className: "-rotate-3 z-20 mt-4", enterDelay: "480ms", floatDelay: "-1.8s" },
  { src: "/Alex7.png", alt: "Alexandria spot 7", className: "-rotate-6 z-10", enterDelay: "560ms", floatDelay: "-2.7s" },
];

function MobilePhotoRow({ photos }) {
  return (
    <div aria-hidden="true" className="flex items-center justify-center sm:hidden">
      {photos.map((photo) => (
        <div
          key={photo.src}
          style={{ animationDelay: photo.enterDelay }}
          className={`animate-hero-rise relative -ml-5 h-24 w-24 first:ml-0 min-[375px]:h-28 min-[375px]:w-28 ${photo.className}`}
        >
          <div
            style={{ animationDelay: photo.floatDelay }}
            className="animate-photo-float relative h-full w-full overflow-hidden rounded-2xl border-2 border-cream/90 bg-cream/80 p-1.5 shadow-card dark:border-cream/15 dark:bg-dark-plum/70"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="120px"
              className="rounded-xl object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function Home({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Home");

  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate flex min-h-[96svh] flex-col items-center justify-center gap-8 overflow-hidden px-4 py-20 sm:min-h-[96vh] sm:flex-row sm:gap-0 sm:px-6 sm:py-24">
        {/* Background */}
        <Image
          src="/sea-photo.png"
          alt="Alexandria sunset boats on the sea"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85 dark:opacity-70"
        />

        {/* Background Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-cream/55 via-cream/45 to-cream/85 dark:from-dark-plum/60 dark:via-dark-plum/50 dark:to-dark-plum/90"
        />

        {/* Side Photos (tablet + desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden sm:block"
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
                  sizes="(max-width: 1024px) 160px, 260px"
                  className="rounded-xl object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile photos: top row */}
        <div className="relative z-20 sm:hidden">
          <MobilePhotoRow photos={mobileTopRow} />
        </div>

        {/* Center Content */}
        <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center px-2 text-center">
          {/* Heading */}
          <h1
            style={{ animationDelay: "80ms" }}
            className="animate-hero-rise mb-5 font-heading text-3xl font-extrabold leading-[1.2] tracking-tight text-[var(--foreground)] min-[375px]:text-4xl sm:mb-6 sm:text-5xl md:text-6xl"
          >
            <span className="block">{t("line1")}</span>

            <span className="mt-2 block text-royal-purple dark:text-sunny-gold">
              {t("line2")}
            </span>

            <span className="mt-2 block">{t("line3")}</span>
          </h1>

          {/* Description */}
          <p
            style={{ animationDelay: "200ms" }}
            className="animate-hero-rise mb-7 max-w-[280px] text-sm leading-7 text-[var(--foreground)]/85 min-[375px]:max-w-xs sm:mb-9 sm:max-w-md sm:text-lg sm:leading-8"
          >
            {t("description")}
          </p>

          {/* Buttons */}
          <div
            style={{ animationDelay: "320ms" }}
            className="animate-hero-rise flex flex-wrap justify-center gap-3 sm:gap-4"
          >
            <Link
              href="/spots"
              className="rounded-xl bg-royal-purple px-6 py-3 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-deep-purple sm:px-8 sm:py-4 sm:text-base"
            >
              {t("letsGo")}
            </Link>

            <a
              href="#features"
              className="rounded-xl border-2 border-royal-purple bg-cream/80 px-6 py-3 text-sm font-bold text-royal-purple backdrop-blur-sm transition duration-300 hover:bg-royal-purple hover:text-white sm:px-8 sm:py-4 sm:text-base dark:border-sunny-gold dark:bg-dark-plum/80 dark:text-sunny-gold dark:hover:bg-sunny-gold dark:hover:text-dark-plum"
            >
              {t("learnMore")}
            </a>
          </div>
        </div>

        {/* Mobile photos: bottom row */}
        <div className="relative z-20 sm:hidden">
          <MobilePhotoRow photos={mobileBottomRow} />
        </div>
      </section>

      {/* Features Section */}
      <Features />

      {/* Testimonials Section */}
      <Testimonials />
    </>
  );
}
