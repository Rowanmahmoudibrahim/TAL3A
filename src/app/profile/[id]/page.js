import { Suspense } from "react";
import { OutingDetails } from "@/features/profile/OutingViews";

export default function Page({ params }) {
  return (
    <Suspense fallback={<p className="p-6">Loading…</p>}>
      <OutingDetails params={params} />
    </Suspense>
  );
}
