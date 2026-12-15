import Link from "next/link";

export default function LoginButton() {
  return (
    <Link
      href="/login"
      aria-label="Login"
      title="Login"
      className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-royal-purple p-0 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-deep-purple dark:bg-sunny-gold dark:text-dark-plum dark:hover:bg-sunny-gold sm:h-auto sm:w-auto sm:px-6 sm:py-3"
    >
      {/* أيقونة اليوزر تظهر في الموبايل فقط */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4 sm:hidden"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </svg>

      {/* نص الزرار الأصلي يظهر في اللابتوب فقط */}
      <span className="hidden font-body text-sm font-bold sm:inline">
        Login
      </span>
    </Link>
  );
}