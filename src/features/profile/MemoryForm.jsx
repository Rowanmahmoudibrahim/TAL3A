"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useTal3aData, saveMemory, compress } from "./data";
import {
  Page,
  Loading,
  Back,
  Photo,
  Empty,
  card,
  soft,
  field,
  btn,
  formatDate,
} from "./ui";

// Animations
const ANIMATIONS = `
@keyframes tal3aCardIn {
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tal3a-card {
    animation: none !important;
  }
}
`;

const today = () => new Date().toLocaleDateString("en-CA");

export default function MemoryForm() {
  const data = useTal3aData();
  const search = useSearchParams();

  if (!data) return <Loading />;

  const existing = data.memories.find(
    (m) => m.id === search.get("edit")
  );

  return (
    <Fields
      key={search.toString()}
      data={data}
      existing={existing}
      tripId={search.get("trip")}
    />
  );
}

function Fields({ data: { trips, profile }, existing, tripId }) {
  const t = useTranslations("MemoryForm");
  const locale = useLocale();
  const router = useRouter();

  const [form, setForm] = useState(
    () =>
      existing ?? {
        tripId: trips.some((tr) => tr.id === tripId)
          ? tripId
          : trips[0]?.id ?? "",
        photo: "",
        place: "",
        caption: "",
        date: today(),
        by: profile.name ?? "",
      }
  );

  const [error, setError] = useState("");

  const set = (key, value) =>
    setForm((f) => ({ ...f, [key]: value }));

  const trip = trips.find((tr) => tr.id === form.tripId);

  // Remove duplicated outings by ID
  const uniqueTrips = [
    ...new Map(trips.map((tr) => [tr.id, tr])).values(),
  ];

  // Get unique place names
  const placeMap = new Map();

  (trip?.places ?? [])
    .filter((p) => !p.transit && p.name)
    .forEach((p) => {
      const name = p.name.trim();
      const normalized = name.toLowerCase();

      if (name && !placeMap.has(normalized)) {
        placeMap.set(normalized, name);
      }
    });

  const placeNames = [...placeMap.values()];

  // Keep an existing or newly typed place
  if (
    form.place?.trim() &&
    !placeNames.some(
      (name) =>
        name.toLowerCase() === form.place.trim().toLowerCase()
    )
  ) {
    placeNames.push(form.place.trim());
  }

  if (!trips.length) {
    return (
      <Page narrow>
        <Back>{t("back")}</Back>
        <Empty
          icon="🏖️"
          title={t("saveOutingFirst")}
          text={t("saveOutingText")}
          href="/outing"
          action={t("planOuting")}
        />
      </Page>
    );
  }

  async function pick(file) {
    if (!file) return;

    if (!file.type.startsWith("image/") || file.size > 10e6) {
      return setError(t("errors.badImage"));
    }

    try {
      set("photo", await compress(file));
      setError("");
    } catch {
      setError(t("errors.readImage"));
    }
  }

  function submit(e) {
    e.preventDefault();

    if (!form.photo) {
      return setError(t("errors.needPhoto"));
    }

    try {
      saveMemory({
        ...form,
        place: form.place.trim(),
      });

      router.push(`/profile/${form.tripId}/memories`);
    } catch {
      setError(t("errors.storageFull"));
    }
  }

  return (
    <Page narrow>
      <style>{ANIMATIONS}</style>

      <Back>{t("back")}</Back>

      <form
        onSubmit={submit}
        className={`tal3a-card ${card} grid min-w-0 grid-cols-1 gap-4 rounded-3xl border-[3px] border-sunny-gold p-4 sm:grid-cols-2 sm:gap-5 sm:p-6`}
        style={{
          animation: "tal3aCardIn 0.6s ease-out both",
        }}
      >
        {/* Heading */}
        <div className="min-w-0 sm:col-span-2">
          <h1 className="break-words text-2xl font-bold sm:text-3xl">
            {existing ? t("editTitle") : t("addTitle")}
          </h1>

          <p className="mt-1 text-sm leading-relaxed opacity-70">
            {t("subtitle")}
          </p>
        </div>

        {/* Photo Upload */}
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            pick(e.dataTransfer.files[0]);
          }}
          className={`${soft} flex min-w-0 cursor-pointer flex-col items-center gap-4 rounded-2xl border-2 border-dashed border-royal-purple p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-within:ring-2 sm:col-span-2 sm:flex-row sm:p-5 sm:text-start`}
        >
          {form.photo && (
            <Photo
              src={form.photo}
              alt={t("selectedPhoto")}
              className="size-28 shrink-0 rounded-2xl border-2 border-sunny-gold object-cover"
            />
          )}

          <span className="min-w-0 font-bold leading-relaxed">
            {form.photo ? t("changePhoto") : t("dropPhoto")}

            <small className="mt-1 block text-xs font-normal opacity-70">
              {t("photoHint")}
            </small>
          </span>

          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => pick(e.target.files[0])}
          />
        </label>

        {/* Related Outing */}
        <label className="min-w-0 text-sm font-bold leading-relaxed">
          {t("relatedOuting")}

          <select
            className={`${field} mt-2 w-full min-w-0`}
            value={form.tripId}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                tripId: e.target.value,
                place: "",
              }))
            }
            required
          >
            {uniqueTrips.map((tr) => (
              <option key={tr.id} value={tr.id}>
                {tr.title} — {formatDate(tr.date, locale)}
              </option>
            ))}
          </select>
        </label>

        {/* Place - Select or Type */}
        <label className="min-w-0 text-sm font-bold leading-relaxed">
          {t("place")}

          <input
            type="text"
            list="memory-places"
            className={`${field} mt-2 w-full min-w-0`}
            placeholder={t("placePlaceholder")}
            value={form.place}
            onChange={(e) => set("place", e.target.value)}
            maxLength={100}
            autoComplete="off"
          />

          <datalist id="memory-places">
            {placeNames.map((name, index) => (
              <option key={`${name}-${index}`} value={name} />
            ))}
          </datalist>

          <small className="mt-1 block font-normal opacity-60">
            {t("placeHint")}
          </small>
        </label>

        {/* Memory Date */}
        <label className="min-w-0 text-sm font-bold leading-relaxed">
          {t("memoryDate")}

          <input
            type="date"
            required
            className={`${field} mt-2 w-full min-w-0`}
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
          />
        </label>

        {/* Uploaded By */}
        <label className="min-w-0 text-sm font-bold leading-relaxed">
          {t("uploadedBy")}

          <input
            type="text"
            className={`${field} mt-2 w-full min-w-0`}
            placeholder={t("namePlaceholder")}
            value={form.by}
            onChange={(e) => set("by", e.target.value)}
          />
        </label>

        {/* Caption */}
        <label className="min-w-0 text-sm font-bold leading-relaxed sm:col-span-2">
          {t("caption")}

          <textarea
            rows={4}
            maxLength={300}
            placeholder={t("captionPlaceholder")}
            className={`${field} mt-2 w-full resize-y`}
            value={form.caption}
            onChange={(e) => set("caption", e.target.value)}
          />

          <small className="mt-1 block text-end font-normal opacity-60">
            {form.caption.length}/300
          </small>
        </label>

        {/* Error */}
        {error && (
          <p
            role="alert"
            className="break-words font-bold text-red-500 sm:col-span-2"
          >
            {error}
          </p>
        )}

        {/* Actions */}
        <div className="flex min-w-0 flex-col-reverse gap-3 pt-2 sm:col-span-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            className={`${btn.line} w-full justify-center text-center sm:w-auto`}
            onClick={() => router.back()}
          >
            {t("cancel")}
          </button>

          <button
            type="submit"
            className={`${btn.gold} w-full justify-center text-center sm:w-auto`}
          >
            {t("save")}
          </button>
        </div>
      </form>
    </Page>
  );
}