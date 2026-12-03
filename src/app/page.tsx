import { Suspense } from "react";
import { DemoTour } from "@/components/DemoTour";
import { LendingDesk } from "@/components/LendingDesk";

export default function Home() {
  return (
    <>
      <LendingDesk />
      <Suspense fallback={null}>
        <DemoTour />
      </Suspense>
    </>
  );
}
