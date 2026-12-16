"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuth } from "../../../context/AuthContext";

const inputBase =
  "w-full rounded-button border bg-cream/60 px-4 py-3 font-body text-dark-plum outline-none transition placeholder:text-dark-plum/40 focus:ring-2 dark:bg-dark-plum dark:text-cream dark:placeholder:text-cream/40";
const inputOk =
  "border-royal-purple/25 focus:border-royal-purple focus:ring-royal-purple/30 dark:border-cream/20 dark:focus:border-sunny-gold dark:focus:ring-sunny-gold/30";
const inputBad =
  "border-red-500 focus:border-red-500 focus:ring-red-500/30 dark:border-red-400";

/* الكلمة فوق الحقل: في الإنجليزي حروفها بتتحرك زي الموجة،
   وفي العربي بتظهر عادية (لأن تقطيع الحروف العربي بيفصلها عن بعض) */
function WaveLabel({ htmlFor, text }) {
  const locale = useLocale();

  if (locale === "ar") {
    return (
      <label
        htmlFor={htmlFor}
        className="mb-1 flex font-body text-sm font-bold text-dark-plum dark:text-cream"
      >
        {text}
      </label>
    );
  }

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

function validate({ email, password, confirm }, t) {
  const errors = {};
  if (!email.trim()) {
    errors.email = t("errors.emailRequired");
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = t("errors.emailInvalid");
  }
  if (!password) {
    errors.password = t("errors.passwordRequired");
  } else if (password.length < 6) {
    errors.password = t("errors.passwordShort");
  }
  if (!confirm) {
    errors.confirm = t("errors.confirmRequired");
  } else if (confirm !== password) {
    errors.confirm = t("errors.confirmMismatch");
  }
  return errors;
}

export default function ForgotPasswordPage() {
  const t = useTranslations("ForgotPassword");
  const router = useRouter();
  const { resetPassword } = useAuth();
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleChange(field) {
    return (e) => {
      setForm({ ...form, [field]: e.target.value });
      if (errors[field]) setErrors({ ...errors, [field]: undefined });
    };
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (success) return;

    const found = validate(form, t);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const result = resetPassword({
      email: form.email,
      newPassword: form.password,
    });

    if (!result.ok) {
      setErrors({ email: t("errors.noAccount") });
      return;
    }

    setSuccess(true);
    setTimeout(() => router.push("/login"), 1500);
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 lg:px-6">
      <div className="grid min-h-[34rem] overflow-hidden rounded-[2rem] bg-white shadow-card lg:grid-cols-2 dark:bg-deep-purple/40">
        {/* الصورة (شاشات كبيرة بس) */}
        <div className="relative hidden overflow-hidden lg:block">
          <Image
            src="/login.png"
            alt={t("imageAlt")}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 0px"
            className="scale-[1.12] object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark-plum/85 to-transparent p-8 pt-24">
            <h2 className="font-heading text-3xl font-extrabold text-cream">
              {t("sideTitle")}
            </h2>
            <p className="mt-2 max-w-xs font-body text-cream/85">
              {t("sideText")}
            </p>
          </div>
        </div>

        {/* الفورم */}
        <div className="flex items-center justify-center p-8">
          <div className="w-full max-w-sm">
            <Image
              src="/logo.png"
              alt={t("brand")}
              width={512}
              height={479}
              className="mx-auto mb-4 h-16 w-auto lg:hidden"
            />

            <h1 className="font-heading text-3xl font-extrabold text-royal-purple dark:text-sunny-gold">
              {t("title")}
            </h1>
            <p className="mt-1 font-body text-sm text-dark-plum/70 dark:text-cream/70">
              {t("subtitle")}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <WaveLabel htmlFor="email" text={t("email")} />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder={t("emailPlaceholder")}
                  value={form.email}
                  onChange={handleChange("email")}
                  className={`${inputBase} ${errors.email ? inputBad : inputOk}`}
                />
                {errors.email && <FieldError>{errors.email}</FieldError>}
              </div>

              <div>
                <WaveLabel htmlFor="password" text={t("newPassword")} />
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder={t("newPasswordPlaceholder")}
                    value={form.password}
                    onChange={handleChange("password")}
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
                    className="absolute end-3 top-1/2 -translate-y-1/2 text-royal-purple dark:text-cream"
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

              <div>
                <WaveLabel htmlFor="confirm" text={t("confirm")} />
                <input
                  id="confirm"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder={t("confirmPlaceholder")}
                  value={form.confirm}
                  onChange={handleChange("confirm")}
                  className={`${inputBase} ${errors.confirm ? inputBad : inputOk}`}
                />
                {errors.confirm && <FieldError>{errors.confirm}</FieldError>}
              </div>

              {success && (
                <p
                  role="status"
                  className="rounded-button bg-[#EADBFA] px-4 py-2 font-body text-sm font-bold text-deep-purple dark:bg-[#3c1d63] dark:text-cream"
                >
                  {t("success")}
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
                {success ? t("updated") : t("submit")}
              </button>
            </form>

            <p className="mt-6 text-center font-body text-sm text-dark-plum/70 dark:text-cream/70">
              {t("remembered")}{" "}
              <Link
                href="/login"
                className="font-bold text-royal-purple hover:underline dark:text-sunny-gold"
              >
                {t("backToLogin")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}