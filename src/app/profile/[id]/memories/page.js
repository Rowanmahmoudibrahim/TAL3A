import { Suspense } from "react";
import { OutingMemories } from "@/features/profile/OutingViews";

export default function Page({ params }) {
  return (
    <Suspense fallback={<p className="p-6">Loading…</p>}>
      <OutingMemories params={params} />
    </Suspense>
  );
}
