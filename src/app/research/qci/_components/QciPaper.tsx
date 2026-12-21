import SectionHeading from "@/components/solutions/SectionHeading";
import LRLinkButton from "@/components/ui/LRLinkButton";
import { QCI_PAPER } from "@/lib/research";

// What happens to a repeated fault, with and without reseeding. The fixed
// result is the paper's [[5,1,3]] code, which let a found fault through on
// every test seed.
const FINDINGS = [
  {
    value: "Every run",
    label: "With a fixed encoding, a fault found to slip past the checks got through on every test run.",
  },
  {
    value: `1 in ${QCI_PAPER.oneIn.toLocaleString("en-US")}`,
    label: `With reseeding on a ${QCI_PAPER.qubits}-qubit register, a fault chosen without the seed got through in 1 in ${QCI_PAPER.oneIn.toLocaleString("en-US")} runs.`,
  },
];

export default function QciPaper() {
  return (
    <section>
      <SectionHeading title="What the research found" />

      <article className="default-radius bg-gray-50 p-6 lg:p-8">
        <h3 className="max-w-3xl text-xl font-semibold leading-snug text-gray-800">
          {QCI_PAPER.title}
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          Joint research by {QCI_PAPER.partners}. {QCI_PAPER.published}.
        </p>

        <dl className="mt-8 grid gap-6 border-y border-gray-100 py-6 sm:grid-cols-2">
          {FINDINGS.map(({ value, label }) => (
            <div key={value} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-gray-600">{label}</dt>
              <dd className="text-3xl font-semibold text-gray-800">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-xs text-gray-500">
            A preprint. Results come from simulations under the attack model
            set out in the paper, and assume the seed is kept from the
            operator. Testing on real hardware is the next step.
          </p>
          <LRLinkButton href={QCI_PAPER.url} variant="secondary-outline" external>
            Read the paper
          </LRLinkButton>
        </div>
      </article>
    </section>
  );
}
