import { Suspense } from "react";
import MemoryForm from "@/features/profile/MemoryForm";

export default function AddMemoryPage() {
  return (
    <Suspense fallback={<p className="p-6">Loading…</p>}>
      <MemoryForm />
    </Suspense>
  );
}
