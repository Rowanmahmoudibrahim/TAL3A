"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuth } from "../../../context/AuthContext";

const inputBase =
  "w-full rounded-xl border bg-[#FBEAE0] py-3 ps-10 pe-4 font-body text-sm text-dark-plum outline-none transition placeholder:text-dark-plum/50 focus:ring-2 dark:bg-deep-purple/40 dark:text-cream dark:placeholder:text-cream/50";
const inputOk =
  "border-transparent focus:border-royal-purple focus:ring-royal-purple/30 dark:focus:border-sunny-gold dark:focus:ring-sunny-gold/30";
const inputBad =
  "border-red-500 focus:border-red-500 focus:ring-red-500/30 dark:border-red-400";

function FieldIcon({ type }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none shrink-0 text-dark-plum/70 dark:text-cream/75"
      aria-hidden="true"
    >
      {type === "mail" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      )}
      {type === "lock" && (
        <>
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </>
      )}
      {type === "google" && (
        <>
          <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.05 6.62 2.05 12s4.37 10 10.05 10c5.08 0 9.45-3.66 9.45-9.8 0-.77-.1-1.1-.2-1.1z" />
        </>
      )}
    </svg>
  );
}

function InputLeadingIcon({ type }) {
  return (
    <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-dark-plum/60 dark:text-cream/60">
      <FieldIcon type={type} />
    </span>
  );
}

function Label({ htmlFor, children }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1 block font-body text-sm font-bold text-dark-plum dark:text-cream"
    >
      {children}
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

function validate(email, password, t) {
  const errors = {};
  if (!email.trim()) {
    errors.email = t("errors.emailRequired");
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = t("errors.emailInvalid");
  }
  if (!password) {
    errors.password = t("errors.passwordRequired");
  }
  return errors;
}

export default function LoginPage() {
  const t = useTranslations("Login");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const { login, loginWithGoogle } = useAuth();

  function handleSubmit(e) {
    e.preventDefault();
    if (success) return;
    const found = validate(email, password, t);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      const result = login({ email, password });

      if (!result.ok) {
        setErrors({ password: t("errors.wrongCredentials") });
        return;
      }

      setSuccess(true);
      setTimeout(() => router.push("/profile"), 1500);
    }
  }

  function handleGoogleSignIn() {
    if (success) return;
    const result = loginWithGoogle();
    if (result.ok) {
      setSuccess(true);
      setTimeout(() => router.push("/profile"), 1500);
    }
  }

  return (
    <section className="mx-auto w-full max-w-xl px-4 py-6 sm:py-8">
      <div className="overflow-hidden rounded-[1.75rem] border border-royal-purple/15 bg-[#FFF4EE] shadow-card dark:border-cream/15 dark:bg-dark-plum">
        {/* Header: logo + welcome text فوق صورة البحر الخافتة */}
        <div className="relative isolate overflow-hidden px-5 pb-6 pt-7 text-center sm:px-8 sm:pb-7 sm:pt-8">
          <Image
            src="/sea-photo.png"
            alt=""
            fill
            priority
            sizes="(min-width: 640px) 576px, calc(100vw - 2rem)"
            className="-z-20 object-cover opacity-40 dark:opacity-30"
          />
          {/* تدرج لوني يدمج الصورة في لون الكارت من الأسفل */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-b from-[#FFF4EE]/35 via-[#FFF4EE]/60 to-[#FFF4EE] dark:from-dark-plum/45 dark:via-dark-plum/70 dark:to-dark-plum"
          />

          <Image
            src="/logo.png"
            alt={t("brand")}
            width={512}
            height={479}
            priority
            className="mx-auto h-16 w-auto sm:h-20"
          />

          <h1 className="mt-3 font-heading text-2xl font-extrabold text-deep-purple dark:text-sunny-gold sm:text-3xl">
            {t("welcome")}
          </h1>
          <p className="mx-auto mt-2 max-w-xs font-body text-xs font-bold text-dark-plum/80 dark:text-cream/85 sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 px-5 pb-6 pt-1 sm:px-8 sm:pb-8"
        >
          <div>
            <Label htmlFor="email">{t("email")}</Label>
            <div className="relative">
              <InputLeadingIcon type="mail" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder={t("emailPlaceholder")}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                className={`${inputBase} ${errors.email ? inputBad : inputOk}`}
              />
            </div>
            {errors.email && <FieldError>{errors.email}</FieldError>}
          </div>

          <div>
            <Label htmlFor="password">{t("password")}</Label>
            <div className="relative">
              <InputLeadingIcon type="lock" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder={t("passwordPlaceholder")}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password)
                    setErrors({ ...errors, password: undefined });
                }}
                className={`${inputBase} pe-12 ${
                  errors.password ? inputBad : inputOk
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? t("hidePassword") : t("showPassword")
                }
                className="absolute end-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-dark-plum/70 transition hover:text-dark-plum dark:text-cream/70 dark:hover:text-cream"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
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

          <div className="text-end">
            <Link
              href="/forgot-password"
              className="font-body text-xs font-bold text-deep-purple hover:underline dark:text-sunny-gold sm:text-sm"
            >
              {t("forgot")}
            </Link>
          </div>

          {success && (
            <p
              role="status"
              className="rounded-xl bg-[#EADBFA] px-4 py-2 font-body text-sm font-bold text-deep-purple dark:bg-[#3c1d63] dark:text-cream"
            >
              {t("success")}
            </p>
          )}

          <button
            type="submit"
            disabled={success}
            className={`w-full rounded-full py-3 font-body text-sm font-bold text-white transition hover:-translate-y-0.5 disabled:pointer-events-none ${
              success
                ? "bg-deep-purple/80"
                : "bg-deep-purple hover:bg-royal-purple dark:bg-sunny-gold dark:text-dark-plum dark:hover:bg-sunny-gold/90"
            }`}
          >
            {success ? t("signedIn") : t("signIn")}
          </button>

          {/* Divider: or */}
          <div className="flex items-center gap-3 py-1">
            <div className="h-px flex-1 bg-dark-plum/15 dark:bg-cream/15" />
            <span className="font-body text-xs font-bold text-dark-plum/60 dark:text-cream/60">
              {t("or")}
            </span>
            <div className="h-px flex-1 bg-dark-plum/15 dark:bg-cream/15" />
          </div>

          {/* Continue with Google */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={success}
            className="flex w-full items-center justify-center gap-2.5 rounded-full border border-royal-purple/20 bg-[#FBEAE0]/80 px-4 py-3 font-body text-sm font-bold text-dark-plum transition hover:-translate-y-0.5 hover:bg-[#FBEAE0] disabled:pointer-events-none dark:border-cream/15 dark:bg-deep-purple/40 dark:text-cream dark:hover:bg-deep-purple/60"
          >
            <FieldIcon type="google" />
            <span>{t("google")}</span>
          </button>

          <p className="pt-1 text-center font-body text-xs text-dark-plum/80 dark:text-cream/80 sm:text-sm">
            {t("noAccount")}{" "}
            <Link
              href="/register"
              className="font-bold text-deep-purple hover:underline dark:text-sunny-gold"
            >
              {t("register")}
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}