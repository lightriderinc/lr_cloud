import SectionHeading from "@/components/solutions/SectionHeading";

// The concept, for readers new to error correction: accidental errors versus
// deliberate ones, and why a fixed encoding makes the second kind repeatable.
const ERRORS = [
  {
    label: "Accidental errors",
    text: "Heat, stray signals and hardware flaws knock qubits off course at random. Error correction is built to catch these.",
  },
  {
    label: "Deliberate faults",
    text: "On a shared machine, another user or the operator could add an error on purpose, chosen to slip past the checks. Once one works, it can be repeated on every run.",
    highlight: true,
  },
];

export default function QciProblem() {
  return (
    <section className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center">
      <SectionHeading title="Why computations need protecting">
        Qubits are delicate, so quantum computers use error correction: each
        piece of information is spread across several qubits, and regular
        checks catch and undo most errors. Today, a program is usually encoded
        the same way every time it runs. That is fine against random noise,
        but on shared hardware it gives an attacker a fixed target.
      </SectionHeading>

      <dl className="flex flex-col gap-4">
        {ERRORS.map(({ label, text, highlight }) => (
          <div
            key={label}
            className={`default-radius border-l-3 bg-gray-50 p-5 ${
              highlight ? "gradient-border-brand" : "border-amber-500"
            }`}
          >
            <dt className="font-semibold text-gray-800">{label}</dt>
            <dd className="mt-1 text-sm text-gray-600">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
