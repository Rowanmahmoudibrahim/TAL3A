import { Suspense } from "react";
import { OutingMemories } from "@/features/profile/OutingViews";

// One sample id so Next can prerender the shell (Navbar uses usePathname); real ids render on request.
export function generateStaticParams() {
  return [{ id: "sample" }];
}

export default function Page({ params }) {
  return (
    <Suspense fallback={<p className="p-6">Loading…</p>}>
      <OutingMemories params={params} />
    </Suspense>
  );
}
