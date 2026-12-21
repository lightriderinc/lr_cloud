import SectionHeading from "@/components/solutions/SectionHeading";

// A six-site matrix product state with one generated sample: tensors linked
// in a chain, each with an output leg that gives one value of the sample.

const SITES = 6;
const SAMPLE = [0, 0, 1, 1, 1, 0];

const STEPS = [
  {
    title: "Learn",
    text: "Trained on real data, the chain of tensors captures how values relate to one another.",
  },
  {
    title: "Build",
    text: "A new example is built one value at a time, each choice weighted by the values before it.",
  },
  {
    title: "Draw",
    text: "Every choice needs a random draw. In our research, that randomness comes from quantum sources.",
  },
];

const GAP = 72;
const LEFT = 44;
const BOX = 36;
const BOND_Y = 40;
const VALUE_Y = 118;
const WIDTH = LEFT * 2 + (SITES - 1) * GAP;
const HEIGHT = 140;
const sx = (i: number) => LEFT + i * GAP;

export default function QsdTensor() {
  return (
    <section>
      <SectionHeading title="How a tensor network generates data">
        Tensor networks were first developed to describe complex quantum
        systems. The kind shown here, a matrix product state, breaks one huge
        table of probabilities into a chain of small linked pieces, which
        makes it practical to learn the patterns in a dataset and generate
        new examples from them.
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-center">
        <figure className="flex flex-col gap-4 default-radius bg-gray-50 p-6">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            role="img"
            aria-label={`A chain of ${SITES} linked tensors, each giving one value of a generated example: ${SAMPLE.join(" ")}.`}
            className="mx-auto block h-auto w-full max-w-xl"
          >
            <line
              x1={sx(0) - 30}
              x2={sx(SITES - 1) + 30}
              y1={BOND_Y}
              y2={BOND_Y}
              className="stroke-gray-300"
              strokeWidth={2}
            />
            {SAMPLE.map((value, i) => (
              <g key={i}>
                <line
                  x1={sx(i)}
                  x2={sx(i)}
                  y1={BOND_Y}
                  y2={VALUE_Y - 14}
                  strokeWidth={2}
                  className="stroke-[var(--brand-tertiary)]"
                />
                <rect
                  x={sx(i) - BOX / 2}
                  y={BOND_Y - BOX / 2}
                  width={BOX}
                  height={BOX}
                  rx={3}
                  strokeWidth={1.5}
                  className="fill-gray-700 stroke-gray-700"
                />
                <text
                  x={sx(i)}
                  y={BOND_Y + 4}
                  textAnchor="middle"
                  className="fill-white font-mono text-[11px] font-semibold"
                >
                  A{i + 1}
                </text>
                <circle
                  cx={sx(i)}
                  cy={VALUE_Y}
                  r={14}
                  strokeWidth={1.5}
                  className="fill-white stroke-[var(--brand-tertiary)]"
                />
                <text
                  x={sx(i)}
                  y={VALUE_Y + 4}
                  textAnchor="middle"
                  className="fill-gray-800 font-mono text-[12px] font-semibold"
                >
                  {value}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-gray-100 pt-4 text-xs text-gray-600">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block size-3 rounded-sm bg-gray-700" />
              Tensors, linked in a chain
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block size-3 rounded-full border-[1.5px] border-[var(--brand-tertiary)] bg-white" />
              One value of a generated example
            </span>
          </figcaption>
        </figure>

        <ol className="flex flex-col gap-5">
          {STEPS.map(({ title, text }, i) => (
            <li key={title} className="flex gap-4">
              <span className="font-mono text-sm font-semibold text-gray-200">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-semibold text-gray-800">{title}</h3>
                <p className="mt-1 text-sm text-gray-600">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
