import SectionHeading from "@/components/solutions/SectionHeading";
import { RESEARCH } from "@/lib/research";
import { SOLUTIONS } from "@/lib/solutions";
import Link from "next/link";
import { MdArrowForward } from "react-icons/md";

// Light Rider's technology stack, top layer first. Research layers get a
// brand-coloured number; layers with a page on the site link to it.
const LAYERS: {
  layer: string;
  name: string;
  text: string;
  href?: string;
  research?: boolean;
}[] = [
  {
    layer: "Artificial intelligence",
    name: "Quantum Synthetic Data",
    text: "Training data for AI, generated with tensor networks and quantum randomness.",
    href: RESEARCH["synthetic-data"].href,
    research: true,
  },
  {
    layer: "Quantum execution security",
    name: "Quantum Computational Integrity",
    text: "Keeping the calculations inside quantum computers trustworthy.",
    href: RESEARCH.qci.href,
    research: true,
  },
  {
    layer: "Quantum computing",
    name: "Light Rider Quantum Cloud",
    text: "Access to quantum processors, and the tools to build for them.",
    href: SOLUTIONS.quantum.href,
  },
  {
    layer: "Cryptographic security",
    name: "Veloce and qSearch",
    text: "Finding vulnerable cryptography and moving to post-quantum methods.",
    href: SOLUTIONS.pqc.href,
  },
  {
    layer: "Entropy infrastructure",
    name: "Entropy Management System",
    text: "Randomness from several sources, checked, mixed and delivered.",
    href: SOLUTIONS.entropy.href,
  },
  {
    layer: "Physical-layer security",
    name: "Quantum Light",
    text: "Delivering keys over light, secured by physics.",
  },
];

export default function ResearchStack() {
  return (
    <section className="grid gap-10 lg:grid-cols-[2fr_3fr]">
      <SectionHeading title="How it fits together">
        Light Rider&apos;s products and research form one stack, from the
        physical link up to AI. Each layer builds on the ones below it: PQC
        keys are made from checked quantum randomness, and the same randomness
        feeds the synthetic data research.
      </SectionHeading>

      <div>
        <ol className="divide-y divide-gray-100 overflow-hidden default-radius border border-gray-100">
          {LAYERS.map(({ layer, name, text, href, research }, i) => {
            const number = String(LAYERS.length - i).padStart(2, "0");
            const body = (
              <>
                <span
                  className={`flex size-9 shrink-0 items-center justify-center default-radius font-mono text-2xl font-semibold ${
                    research ? "text-[var(--brand-tertiary)]" : "text-gray-200"
                  }`}
                >
                  {number}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-xs text-gray-500">{layer}</span>
                  <span className="font-semibold text-gray-800">{name}</span>
                  <span className="mt-0.5 text-sm text-gray-600">{text}</span>
                </span>
                {href && (
                  <MdArrowForward className="mt-1 shrink-0 text-gray-300 transition-colors group-hover:text-[var(--brand-primary)]" />
                )}
              </>
            );
            const classes = "flex items-start gap-4 bg-white px-5 py-4";
            return (
              <li key={name}>
                {href ? (
                  <Link href={href} className={`group ${classes} transition-colors hover:bg-gray-50`}>
                    {body}
                  </Link>
                ) : (
                  <div className={classes}>{body}</div>
                )}
              </li>
            );
          })}
        </ol>

        <p className="mt-3 flex items-center gap-2 px-1 text-xs text-gray-500">
          <span className="inline-block size-2.5 rounded-sm bg-[var(--brand-tertiary)]" />
          Research in progress
        </p>
      </div>
    </section>
  );
}
