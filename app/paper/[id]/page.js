import { Suspense } from "react";
import PaperView from "@/components/PaperView";

export default function Page() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <PaperView />
    </Suspense>
  );
}