import SectionHeading from "@/components/solutions/SectionHeading";
import { RESEARCH } from "@/lib/research";
import Link from "next/link";
import type { ReactNode } from "react";
import { MdArrowForward } from "react-icons/md";
import { IntegrityVisual, TensorVisual } from "./ResearchVisuals";

const AREAS: { area: (typeof RESEARCH)[keyof typeof RESEARCH]; visual: ReactNode }[] = [
  { area: RESEARCH.qci, visual: <IntegrityVisual /> },
  { area: RESEARCH["synthetic-data"], visual: <TensorVisual /> },
];

export default function ResearchAreas() {
  return (
    <section>
      <SectionHeading title="Current research">
        One programme protects the computations running on quantum computers.
        The other uses ideas from quantum physics to generate data for AI.
      </SectionHeading>

      <div className="grid gap-4 md:grid-cols-2">
        {AREAS.map(({ area, visual }) => (
          <Link
            key={area.slug}
            href={area.href}
            className="group flex flex-col border border-gray-50 bg-gray-50 default-radius card-hover-primary"
          >
            <div className="border-b border-gray-100 bg-white/60 px-8 py-6">{visual}</div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="text-lg font-semibold text-gray-800">{area.name}</h3>
              <p className="text-sm text-gray-600">{area.summary}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                <span className="text-xs text-gray-500">{area.status}</span>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 transition-colors group-hover:text-[var(--brand-primary)]">
                  Explore {area.short} research <MdArrowForward />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
