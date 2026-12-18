
"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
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
  const router = useRouter();

  const [form, setForm] = useState(
    () =>
      existing ?? {
        tripId: trips.some((t) => t.id === tripId)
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

  const trip = trips.find((t) => t.id === form.tripId);

  // Remove duplicated outings by ID
  const uniqueTrips = [
    ...new Map(trips.map((t) => [t.id, t])).values(),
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
        <Back />
        <Empty
          icon="🏖️"
          title="Save an outing first"
          text="Every memory belongs to an outing."
          href="/outing"
          action="Plan an Outing"
        />
      </Page>
    );
  }

  async function pick(file) {
    if (!file) return;

    if (
      !file.type.startsWith("image/") ||
      file.size > 10e6
    ) {
      return setError("Choose an image up to 10MB.");
    }

    try {
      set("photo", await compress(file));
      setError("");
    } catch {
      setError("Couldn't read that image. Try a JPG or PNG.");
    }
  }

  function submit(e) {
    e.preventDefault();

    if (!form.photo) {
      return setError("Add a photo before saving.");
    }

    try {
      saveMemory({
        ...form,
        place: form.place.trim(),
      });

      router.push(`/profile/${form.tripId}/memories`);
    } catch {
      setError(
        "Browser storage is full. Delete a memory and try again."
      );
    }
  }

  return (
    <Page narrow>
      <style>{ANIMATIONS}</style>

      <Back />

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
            {existing ? "Edit Memory" : "Add Memory"}
          </h1>

          <p className="mt-1 text-sm opacity-70">
            Save a special moment from your Alexandria adventures.
          </p>
        </div>

        {/* Photo Upload */}
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            pick(e.dataTransfer.files[0]);
          }}
          className={`${soft} flex min-w-0 cursor-pointer flex-col items-center gap-4 rounded-2xl border-2 border-dashed border-royal-purple p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-within:ring-2 sm:col-span-2 sm:flex-row sm:p-5 sm:text-left`}
        >
          {form.photo && (
            <Photo
              src={form.photo}
              alt="Selected photo"
              className="size-28 shrink-0 rounded-2xl border-2 border-sunny-gold object-cover"
            />
          )}

          <span className="min-w-0 font-bold">
            {form.photo
              ? "Change your photo"
              : "Drop your photo here or click to choose"}

            <small className="mt-1 block text-xs font-normal opacity-70">
              JPG or PNG up to 10MB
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
        <label className="min-w-0 text-sm font-bold">
          Related Outing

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
            {uniqueTrips.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title} — {t.date}
              </option>
            ))}
          </select>
        </label>

        {/* Place - Select or Type */}
        <label className="min-w-0 text-sm font-bold">
          Place

          <input
            type="text"
            list="memory-places"
            className={`${field} mt-2 w-full min-w-0`}
            placeholder="Choose or type a place..."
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
            Choose an existing place or type a new one.
          </small>
        </label>

        {/* Memory Date */}
        <label className="min-w-0 text-sm font-bold">
          Memory Date

          <input
            type="date"
            required
            className={`${field} mt-2 w-full min-w-0`}
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
          />
        </label>

        {/* Uploaded By */}
        <label className="min-w-0 text-sm font-bold">
          Uploaded By

          <input
            type="text"
            className={`${field} mt-2 w-full min-w-0`}
            placeholder="Your name"
            value={form.by}
            onChange={(e) => set("by", e.target.value)}
          />
        </label>

        {/* Caption */}
        <label className="min-w-0 text-sm font-bold sm:col-span-2">
          Caption

          <textarea
            rows={4}
            maxLength={300}
            placeholder="Write something about this memory..."
            className={`${field} mt-2 w-full resize-y`}
            value={form.caption}
            onChange={(e) => set("caption", e.target.value)}
          />

          <small className="mt-1 block text-right font-normal opacity-60">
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
            Cancel
          </button>

          <button
            type="submit"
            className={`${btn.gold} w-full justify-center text-center sm:w-auto`}
          >
            📌 Save Memory
          </button>
        </div>
      </form>
    </Page>
  );
}
