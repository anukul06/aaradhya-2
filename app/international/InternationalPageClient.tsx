import { Suspense } from "react";
import DestinationCatalogue from "../components/DestinationCatalogue";

export default function InternationalPageClient() {
  return (
    <Suspense fallback={<p className="site-container section-space">Loading destinations…</p>}>
      <DestinationCatalogue group="international" />
    </Suspense>
  );
}
