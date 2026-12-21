import CtaBand from "@/components/solutions/CtaBand";
import type { Metadata } from "next";
import ResearchAreas from "./_components/ResearchAreas";
import ResearchHero from "./_components/ResearchHero";
import ResearchStack from "./_components/ResearchStack";

export const metadata: Metadata = {
  title: "Research | Light Rider Cloud",
  description:
    "Light Rider's research into protecting quantum computations and generating AI training data with tensor networks and quantum randomness.",
};

export default function ResearchPage() {
  return (
    <div className="animate-fade-in-up">
      <ResearchHero />

      <div className="mx-auto flex max-w-7xl flex-col gap-40 py-14">
        <ResearchAreas />
        <ResearchStack />
      </div>

      <div className="-mx-4 lg:-mx-8 -mb-6">
        <CtaBand />
      </div>
    </div>
  );
}
