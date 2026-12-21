// Shared identity for the research programmes on /research. Drives the
// landing page's cards and the research pages' heroes and cross-links.

export type ResearchSlug = "qci" | "synthetic-data";

export interface ResearchArea {
  slug: ResearchSlug;
  href: `/research/${ResearchSlug}`;
  name: string;
  /** Short name for links and breadcrumbs. */
  short: string;
  summary: string;
  /** Where the work stands, in a few words. */
  status: string;
}

export const RESEARCH: Record<ResearchSlug, ResearchArea> = {
  qci: {
    slug: "qci",
    href: "/research/qci",
    name: "Quantum Computational Integrity",
    short: "QCI",
    summary:
      "Keeping calculations on shared quantum computers from being tampered with unnoticed, using error correction and randomized encoding.",
    status: "Preprint available",
  },
  "synthetic-data": {
    slug: "synthetic-data",
    href: "/research/synthetic-data",
    name: "Quantum Synthetic Data",
    short: "Synthetic Data",
    summary:
      "Using tensor networks and quantum randomness to generate realistic training data for AI.",
    status: "Early research, papers coming soon",
  },
};

/** The QCI preprint. Figures are from its simulations (arXiv v2, Nov 2026). */
export const QCI_PAPER = {
  title:
    "Auditing Encoder Reseeding for Quantum Error Correction under a Bounded Cloud Fault Model",
  url: "https://arxiv.org/abs/2608.26600",
  partners: "Light Rider, Texas Tech University and Quantropi",
  published: "arXiv, November 2026",
  /** Simulated register size for the headline result. */
  qubits: 14,
  /** Encoder layers for the headline result. */
  layers: 15,
  /** Runs per corrupted run, for a fault chosen without the seed. */
  oneIn: 10_189,
};
