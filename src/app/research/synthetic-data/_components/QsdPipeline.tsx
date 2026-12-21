import SectionHeading from "@/components/solutions/SectionHeading";
import { SOLUTIONS } from "@/lib/solutions";
import Link from "next/link";
import { MdArrowDownward, MdArrowForward } from "react-icons/md";

// The research architecture, inputs first. The tensor network stage is the
// part under research and is tagged as such.
const STEPS: { title: string; text: string; research?: boolean }[] = [
  {
    title: "Tensor network model",
    text: "Learns the patterns in the training data, then draws new examples, using quantum randomness for each choice.",
    research: true,
  },
  {
    title: "Generation on GPUs",
    text: "Produces synthetic data at the scale AI training needs.",
  },
  {
    title: "Checks and provenance",
    text: "Tests that the data matches the real patterns and is varied enough, then signs it so anyone can verify where it came from.",
  },
  {
    title: "Synthetic datasets",
    text: "Ready for training models and scientific work, and shared through platforms such as Hugging Face.",
  },
];

function Arrow() {
  return (
    <div className="flex justify-center py-2 text-gray-300" aria-hidden="true">
      <MdArrowDownward />
    </div>
  );
}

export default function QsdPipeline() {
  return (
    <section className="grid gap-10 lg:grid-cols-[2fr_3fr]">
      <SectionHeading title="From randomness to a dataset">
        The system we&apos;re building, end to end. Collecting quantum
        randomness and using it to seed generated data already work today.
        Bringing tensor network models into the process, and showing that the
        result is better data, are what this research sets out to do.
      </SectionHeading>

      <ol className="flex flex-col">
        <li className="grid gap-2 sm:grid-cols-2">
          <div className="flex flex-col default-radius bg-gray-50 p-5">
            <h3 className="font-semibold text-gray-800">Quantum randomness</h3>
            <p className="mt-1 text-sm text-gray-600">
              Random numbers from quantum processors and quantum random number
              generators.
            </p>
            <Link
              href={SOLUTIONS.entropy.href}
              className="brand-link mt-auto inline-flex items-center gap-1 self-start pt-3 text-sm"
            >
              {SOLUTIONS.entropy.name} <MdArrowForward />
            </Link>
          </div>
          <div className="default-radius bg-gray-50 p-5">
            <h3 className="font-semibold text-gray-800">Training data</h3>
            <p className="mt-1 text-sm text-gray-600">
              Real-world and scientific datasets for the model to learn from.
            </p>
          </div>
        </li>

        {STEPS.map(({ title, text, research }) => (
          <li key={title}>
            <Arrow />
            <div className="default-radius bg-gray-50 px-5 py-4">
              <h3 className="flex flex-wrap items-center justify-between gap-2 font-semibold text-gray-800">
                {title}
                {research && (
                  <span className="rounded border border-gray-200 bg-white px-2 py-0.5 text-xs font-normal text-gray-600">
                    In research
                  </span>
                )}
              </h3>
              <p className="mt-1 text-sm text-gray-600">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
