"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import { useTal3aData, saveMemory, compress } from "./data";
import { Page, Loading, Back, Photo, Empty, card, soft, field, btn } from "./ui";

const today = () => new Date().toLocaleDateString("en-CA"); // local YYYY-MM-DD

export default function MemoryForm() {
  const data = useTal3aData();
  const search = useSearchParams();
  if (!data) return <Loading />;
  const existing = data.memories.find((m) => m.id === search.get("edit"));
  return <Fields key={search.toString()} data={data} existing={existing} tripId={search.get("trip")} />;
}

function Fields({ data: { trips, profile }, existing, tripId }) {
  const router = useRouter();
  const [form, setForm] = useState(() => existing ?? {
    tripId: trips.some((t) => t.id === tripId) ? tripId : (trips[0]?.id ?? ""),
    photo: "", place: "", caption: "", date: today(), by: profile.name ?? "",
  });
  const [error, setError] = useState("");
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const trip = trips.find((t) => t.id === form.tripId);

  if (!trips.length) return <Page narrow><Back /><Empty icon="🏖️" title="Save an outing first" text="Every memory belongs to an outing." href="/outing" action="Plan an Outing" /></Page>;

  async function pick(file) {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 10e6) return setError("Choose an image up to 10MB.");
    try { set("photo", await compress(file)); setError(""); }
    catch { setError("Couldn’t read that image. Try a JPG or PNG."); }
  }
  function submit(e) {
    e.preventDefault();
    if (!form.photo) return setError("Add a photo before saving.");
    try { saveMemory(form); router.push(`/profile/${form.tripId}/memories`); }
    catch { setError("Browser storage is full. Delete a memory and try again."); }
  }

  return (
    <Page narrow>
      <Back />
      <form onSubmit={submit} className={`${card} grid gap-4 p-6 sm:grid-cols-2`}>
        <h1 className="text-3xl sm:col-span-2">{existing ? "Edit Memory" : "Add Memory"}</h1>
        <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}
          className={`${soft} flex cursor-pointer flex-wrap items-center gap-4 border-2 border-dashed border-royal-purple p-5 focus-within:ring-2 sm:col-span-2`}>
          {form.photo && <Photo src={form.photo} alt="Selected photo" className="size-28 rounded-button" />}
          <span className="font-bold">Drop your photo here or click to choose<br /><small>JPG or PNG up to 10MB</small></span>
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => pick(e.target.files[0])} />
        </label>
        <label className="text-sm font-bold">Related outing
          <select className={field} value={form.tripId} onChange={(e) => setForm((f) => ({ ...f, tripId: e.target.value, place: "" }))}>
            {trips.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold">Place
          <select className={field} value={form.place} onChange={(e) => set("place", e.target.value)}>
            <option value="">No specific place</option>
            {trip?.places.map((p, i) => <option key={i}>{p.name}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold">Memory date<input type="date" required className={field} value={form.date} onChange={(e) => set("date", e.target.value)} /></label>
        <label className="text-sm font-bold">Uploaded by<input className={field} value={form.by} onChange={(e) => set("by", e.target.value)} /></label>
        <label className="text-sm font-bold sm:col-span-2">Caption<textarea rows={3} maxLength={300} className={field} value={form.caption} onChange={(e) => set("caption", e.target.value)} /></label>
        {error && <p role="alert" className="font-bold sm:col-span-2">{error}</p>}
        <div className="flex justify-end gap-3 sm:col-span-2">
          <button type="button" className={btn.line} onClick={() => router.back()}>Cancel</button>
          <button className={btn.gold}>📌 Save Memory</button>
        </div>
      </form>
    </Page>
  );
}
