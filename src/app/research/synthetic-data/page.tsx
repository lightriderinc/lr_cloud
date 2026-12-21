import CtaBand from "@/components/solutions/CtaBand";
import { RESEARCH } from "@/lib/research";
import type { Metadata } from "next";
import QsdFoundations from "./_components/QsdFoundations";
import QsdHero from "./_components/QsdHero";
import QsdPipeline from "./_components/QsdPipeline";
import QsdTensor from "./_components/QsdTensor";
import QsdWhy from "./_components/QsdWhy";

const area = RESEARCH["synthetic-data"];

export const metadata: Metadata = {
  title: `${area.name} | Light Rider Cloud`,
  description: area.summary,
};

export default function Page() {
  return (
    <div className="animate-fade-in-up">
      <QsdHero />

      <div className="mx-auto flex max-w-7xl flex-col gap-40 py-14">
        <QsdWhy />
        <QsdTensor />
        <QsdPipeline />
        <QsdFoundations />
      </div>

      <div className="-mx-4 lg:-mx-8 -mb-6">
        <CtaBand />
      </div>
    </div>
  );
}
