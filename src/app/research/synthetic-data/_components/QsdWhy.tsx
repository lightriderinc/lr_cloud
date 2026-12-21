import SectionHeading from "@/components/solutions/SectionHeading";

const COMPARISON = [
  {
    label: "Real data",
    text: "Expensive and slow to collect, often too sensitive to share, and for rare cases there may simply not be enough of it.",
  },
  {
    label: "Synthetic data",
    text: "Generated to follow the same patterns as real data, without copying any real record. It can be made in the amounts you need and shared more freely.",
    highlight: true,
  },
];

export default function QsdWhy() {
  return (
    <section className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center">
      <SectionHeading title="Why synthetic data">
        AI models learn by example, and they need a great many examples to
        spot patterns and make accurate predictions. Synthetic data lets teams
        train models, test software and share analysis sooner, without waiting
        on real-world data or the privacy reviews that come with it.
      </SectionHeading>

      <dl className="flex flex-col gap-4">
        {COMPARISON.map(({ label, text, highlight }) => (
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
