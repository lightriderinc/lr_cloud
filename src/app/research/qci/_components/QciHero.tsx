import PageHero from "@/components/solutions/PageHero";
import LRLinkButton from "@/components/ui/LRLinkButton";
import { QCI_PAPER, RESEARCH } from "@/lib/research";
import ResearchBreadcrumb from "../../_components/ResearchBreadcrumb";
import { IntegrityVisual } from "../../_components/ResearchVisuals";

const { name, short } = RESEARCH.qci;

export default function QciHero() {
  return (
    <PageHero>
      <ResearchBreadcrumb current={short} />

      <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-center">
        <div className="flex flex-col gap-6">
          <div className="flex max-w-2xl flex-col gap-3">
            <h1 className="hero font-semibold leading-tight text-gray-800">{name}</h1>
            <p className="text-lg text-gray-700">
              Making sure a quantum computer&apos;s results can be trusted, even
              on a machine shared with others.
            </p>
            <p className="text-sm text-gray-600">
              Post-quantum cryptography protects information from quantum
              computers. QCI protects the calculations running inside them.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <LRLinkButton href={QCI_PAPER.url} external>
              Read the research paper
            </LRLinkButton>
          </div>
        </div>
        <div className="hidden lg:block">
          <IntegrityVisual />
        </div>
      </div>
    </PageHero>
  );
}
