"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const inputBase =
  "w-full rounded-button border bg-cream/60 px-4 py-3 font-body text-dark-plum outline-none transition placeholder:text-dark-plum/40 focus:ring-2 dark:bg-dark-plum dark:text-cream dark:placeholder:text-cream/40";
const inputOk =
  "border-royal-purple/25 focus:border-royal-purple focus:ring-royal-purple/30 dark:border-cream/20 dark:focus:border-sunny-gold dark:focus:ring-sunny-gold/30";
const inputBad =
  "border-red-500 focus:border-red-500 focus:ring-red-500/30 dark:border-red-400";

/* الكلمة فوق الحقل، وحروفها بتتحرك زي الموجة كل كام ثانية */
function WaveLabel({ htmlFor, text }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1 flex font-body text-sm font-bold text-dark-plum dark:text-cream"
    >
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className="label-letter"
          style={{ animationDelay: `${i * 90}ms` }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </label>
  );
}

function FieldError({ children }) {
  return (
    <p
      role="alert"
      className="mt-1 font-body text-sm font-bold text-red-600 dark:text-red-300"
    >
      {children}
    </p>
  );
}

function validate(email, password) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Enter your email.";
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = "Enter a valid email, like name@example.com.";
  }
  if (!password) {
    errors.password = "Enter your password.";
  }
  return errors;
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (success) return;
    const found = validate(email, password);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSuccess(true);
      setTimeout(() => router.push("/"), 1500);
    }
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 lg:px-6">
      <div className="grid min-h-[34rem] overflow-hidden rounded-[2rem] bg-white shadow-card lg:grid-cols-2 dark:bg-deep-purple/40">
        {/* الصورة (شاشات كبيرة بس) */}
        <div className="relative hidden overflow-hidden lg:block">
          <Image
            src="/login.png"
            alt="Alexandria sunset"
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 0px"
            className="scale-[1.12] object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark-plum/85 to-transparent p-8 pt-24">
            <h2 className="font-heading text-3xl font-extrabold text-cream">
              Welcome back to Tal3a
            </h2>
            <p className="mt-2 max-w-xs font-body text-cream/85">
              Your next outing in Alexandria is one login away.
            </p>
          </div>
        </div>

        {/* الفورم */}
        <div className="flex items-center justify-center p-8">
          <div className="w-full max-w-sm">
            <Image
              src="/logo.png"
              alt="Tal3a"
              width={512}
              height={479}
              className="mx-auto mb-4 h-16 w-auto lg:hidden"
            />

            <h1 className="font-heading text-3xl font-extrabold text-royal-purple dark:text-sunny-gold">
              Login
            </h1>
            <p className="mt-1 font-body text-sm text-dark-plum/70 dark:text-cream/70">
              Good to see you again.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <WaveLabel htmlFor="email" text="Email" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  className={`${inputBase} ${errors.email ? inputBad : inputOk}`}
                />
                {errors.email && <FieldError>{errors.email}</FieldError>}
              </div>

              <div>
                <WaveLabel htmlFor="password" text="Password" />
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password)
                        setErrors({ ...errors, password: undefined });
                    }}
                    className={`${inputBase} pr-12 ${
                      errors.password ? inputBad : inputOk
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-royal-purple dark:text-cream"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {showPassword ? (
                        <>
                          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                          <circle cx="12" cy="12" r="3" />
                        </>
                      ) : (
                        <>
                          <path d="M3 3l18 18" />
                          <path d="M10.6 6.1A9.8 9.8 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.2 3.9M6.6 7.6A17 17 0 0 0 2 12s3.5 6 10 6a9.7 9.7 0 0 0 4-.9" />
                          <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
                        </>
                      )}
                    </svg>
                  </button>
                </div>
                {errors.password && <FieldError>{errors.password}</FieldError>}
              </div>

              <div className="text-right">
                <Link
                  href="#"
                  className="font-body text-sm font-bold text-royal-purple hover:underline dark:text-sunny-gold"
                >
                  Forgot password?
                </Link>
              </div>

              {success && (
                <p
                  role="status"
                  className="rounded-button bg-[#EADBFA] px-4 py-2 font-body text-sm font-bold text-deep-purple dark:bg-[#3c1d63] dark:text-cream"
                >
                  You&apos;re in. Taking you home…
                </p>
              )}

              <button
                type="submit"
                className={`w-full rounded-button py-3 font-body font-bold text-cream transition hover:-translate-y-0.5 ${
                  success
                    ? "bg-royal-purple/80"
                    : "bg-royal-purple hover:bg-deep-purple dark:bg-sunny-gold dark:text-dark-plum dark:hover:bg-sunny-gold/90"
                }`}
              >
                {success ? "Logged in ✓" : "Login"}
              </button>
            </form>

            <p className="mt-6 text-center font-body text-sm text-dark-plum/70 dark:text-cream/70">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-bold text-royal-purple hover:underline dark:text-sunny-gold"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}