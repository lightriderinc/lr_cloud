import CtaBand from "@/components/solutions/CtaBand";
import { RESEARCH } from "@/lib/research";
import type { Metadata } from "next";
import QciApproach from "./_components/QciApproach";
import QciFits from "./_components/QciFits";
import QciHero from "./_components/QciHero";
import QciPaper from "./_components/QciPaper";
import QciProblem from "./_components/QciProblem";

const area = RESEARCH.qci;

export const metadata: Metadata = {
  title: `${area.name} | Light Rider Cloud`,
  description: area.summary,
};

export default function Page() {
  return (
    <div className="animate-fade-in-up">
      <QciHero />

      <div className="mx-auto flex max-w-7xl flex-col gap-40 py-14">
        <QciProblem />
        <QciApproach />
        <QciPaper />
        <QciFits />
      </div>

      <div className="-mx-4 lg:-mx-8 -mb-6">
        <CtaBand />
      </div>
    </div>
  );
}
