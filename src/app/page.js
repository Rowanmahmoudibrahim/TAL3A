
import Image from "next/image";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[var(--background)]">
        <div className="mx-auto grid min-h-[85vh] max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-12 lg:px-10">

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">

            <h1 className="mb-6 font-heading text-4xl font-extrabold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl">
              Alex Is Calling...
              <span className="mt-2 block text-royal-purple dark:text-sunny-gold">
                Let's Make It
              </span>
              <span className="mt-2 block">TAL3A!</span>
            </h1>

            <p className="mb-9 max-w-md text-base leading-8 text-[var(--foreground)] opacity-75 sm:text-lg">
              Find your vibe. Choose your spot. Enjoy the moment.
            </p>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start">
              <a
                href="#features"
                className="rounded-xl bg-royal-purple px-7 py-3.5 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-deep-purple sm:px-8 sm:py-4"
              >
                Let's Go!
              </a>

              <a
                href="#how-it-works"
                className="rounded-xl border-2 border-royal-purple px-7 py-3.5 font-bold text-royal-purple transition duration-300 hover:bg-royal-purple hover:text-white dark:border-sunny-gold dark:text-sunny-gold dark:hover:bg-sunny-gold dark:hover:text-dark-plum sm:px-8 sm:py-4"
              >
                Learn More
              </a>
            </div>

          </div>

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-10 rounded-full bg-sunny-gold/20 blur-3xl" />

            <Image
              src="/herooo.png"
              alt="Alexandria seaside, tram and horse carriage"
              width={1312}
              height={1140}
              priority
              className="relative z-10 h-auto w-full scale-125 object-contain drop-shadow-xl"
            />
          </div>

        </div>
      </section>

      {/* Features Section */}
      <Features />
      <HowItWorks />
    </>
  );
}
