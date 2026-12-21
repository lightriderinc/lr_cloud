import PageHero from "@/components/solutions/PageHero";
import { RESEARCH } from "@/lib/research";
import ResearchBreadcrumb from "../../_components/ResearchBreadcrumb";
import { TensorVisual } from "../../_components/ResearchVisuals";

const { name, short, status } = RESEARCH["synthetic-data"];

export default function QsdHero() {
  return (
    <PageHero>
      <ResearchBreadcrumb current={short} />

      <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-center">
        <div className="flex max-w-2xl flex-col gap-3">
          <h1 className="hero font-semibold leading-tight text-gray-800">{name}</h1>
          <p className="text-lg text-gray-700">
            Realistic training data for AI, generated with tensor networks and
            quantum randomness.
          </p>
          <p className="text-sm text-gray-600">
            We&apos;re combining maths from quantum physics, randomness from
            quantum sources and fast classical computing to generate data that
            is varied, realistic and can be traced back to how it was made.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 text-xs text-gray-500">
            <span className="inline-block size-2 rounded-full bg-[var(--brand-secondary)]" />
            {status}
          </p>
        </div>
        <div className="hidden lg:block">
          <TensorVisual />
        </div>
      </div>
    </PageHero>
  );
}
