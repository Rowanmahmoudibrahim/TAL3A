"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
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
      className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-dark-plum/60 dark:text-cream/60"
      aria-hidden="true"
    >
      {type === "person" && (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20a8 8 0 0 1 16 0" />
        </>
      )}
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
    </svg>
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

/* خانة باسورد فيها قفل في البداية وزرار العين في النهاية */
function PasswordField({
  id,
  label,
  placeholder,
  value,
  onChange,
  error,
  showLabel,
  hideLabel,
}) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <FieldIcon type="lock" />
        <input
          id={id}
          type={show ? "text" : "password"}
          autoComplete="new-password"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${inputBase} pe-12 ${error ? inputBad : inputOk}`}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? hideLabel : showLabel}
          className="absolute end-3 top-1/2 -translate-y-1/2 text-dark-plum/70 dark:text-cream/70"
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
            {show ? (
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
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}

function validate({ name, email, password, confirm }, t) {
  const errors = {};
  if (!name.trim()) errors.name = t("errors.nameRequired");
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

export default function RegisterPage() {
  const t = useTranslations("Register");
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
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

    const result = register({
      name: form.name,
      email: form.email,
      password: form.password,
    });

    if (!result.ok) {
      setErrors({ email: t("errors.emailTaken") });
      return;
    }

    setSuccess(true);
    setTimeout(() => router.push("/profile"), 1500);
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-8">
      <div className="overflow-hidden rounded-[1.75rem] border border-royal-purple/15 bg-[#FFF4EE] shadow-card dark:border-cream/15 dark:bg-dark-plum">
        {/* Header */}
        <div className="relative bg-deep-purple px-6 pb-12 pt-6 sm:px-8">
          <div className="flex items-start gap-3">
            <Image
              src="/logo.png"
              alt={t("brand")}
              width={512}
              height={479}
              className="h-12 w-auto"
            />

            <div className="min-w-0 flex-1">
              <h1 className="font-heading text-2xl font-extrabold text-white">
                {t("title")}
              </h1>
            </div>
          </div>

          <p className="mt-3 font-body text-sm font-bold leading-snug text-cream">
            {t("subtitle")}
          </p>

          {/* Wave edge */}
          <svg
            viewBox="0 0 400 24"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute -bottom-px left-0 h-6 w-full text-[#FFF4EE] dark:text-dark-plum"
          >
            <path
              fill="currentColor"
              d="M0 12c50 18 100 18 150 6s100-18 150-6 70 8 100 0v12H0Z"
            />
          </svg>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 p-5 pt-2 sm:p-8 sm:pt-3"
        >
          <div>
            <Label htmlFor="name">{t("fullName")}</Label>
            <div className="relative">
              <FieldIcon type="person" />
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder={t("fullNamePlaceholder")}
                value={form.name}
                onChange={handleChange("name")}
                className={`${inputBase} ${errors.name ? inputBad : inputOk}`}
              />
            </div>
            {errors.name && <FieldError>{errors.name}</FieldError>}
          </div>

          <div>
            <Label htmlFor="email">{t("email")}</Label>
            <div className="relative">
              <FieldIcon type="mail" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder={t("emailPlaceholder")}
                value={form.email}
                onChange={handleChange("email")}
                className={`${inputBase} ${errors.email ? inputBad : inputOk}`}
              />
            </div>
            {errors.email && <FieldError>{errors.email}</FieldError>}
          </div>

          <PasswordField
            id="password"
            label={t("password")}
            placeholder={t("passwordPlaceholder")}
            value={form.password}
            onChange={handleChange("password")}
            error={errors.password}
            showLabel={t("showPassword")}
            hideLabel={t("hidePassword")}
          />

          <PasswordField
            id="confirm"
            label={t("confirm")}
            placeholder={t("confirmPlaceholder")}
            value={form.confirm}
            onChange={handleChange("confirm")}
            error={errors.confirm}
            showLabel={t("showPassword")}
            hideLabel={t("hidePassword")}
          />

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
            className={`w-full rounded-full py-3 font-body text-sm font-bold text-white transition hover:-translate-y-0.5 ${
              success
                ? "bg-deep-purple/80"
                : "bg-deep-purple hover:bg-royal-purple dark:bg-sunny-gold dark:text-dark-plum dark:hover:bg-sunny-gold/90"
            }`}
          >
            {success ? t("created") : t("submit")}
          </button>
        </form>
      </div>
    </section>
  );
}