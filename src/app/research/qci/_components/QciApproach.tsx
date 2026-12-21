import SectionHeading from "@/components/solutions/SectionHeading";

// The paper's seed-blind encoder (its Eq. 2), drawn small for two runs:
// layers of single-qubit gates picked by the seed, between fixed layers of
// two-qubit CZ gates in a brickwork pattern. The paper draws from the 24
// single-qubit Cliffords; a few of their names stand in for them here.

const QUBITS = 5;
const CZ_LAYERS: [number, number][][] = [
  [[0, 1], [2, 3]],
  [[1, 2], [3, 4]],
];

// Single-qubit gates for each run: one array per layer, one gate per qubit.
const RUNS = [
  { label: "Run 1", gates: [["H", "S", "X", "SH", "Z"], ["Y", "HS", "H", "S", "X"], ["S", "Z", "HS", "Y", "H"]] },
  { label: "Run 2", gates: [["SX", "Z", "H", "Y", "S"], ["H", "X", "SH", "Z", "HS"], ["Y", "H", "S", "X", "SX"]] },
];

const COL = 50;
const ROW = 34;
const LEFT = 28;
const BOX = 26;
const COLS = RUNS[0].gates.length + CZ_LAYERS.length;
const WIDTH = LEFT + COLS * COL + 8;
const HEIGHT = QUBITS * ROW;
const cx = (col: number) => LEFT + col * COL + COL / 2;
const cy = (q: number) => q * ROW + ROW / 2;

function Encoder({ gates, label }: { gates: string[][]; label: string }) {
  return (
    <figure className="flex flex-col gap-3">
      <figcaption className="text-sm font-semibold text-gray-800">{label}</figcaption>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`${label}: single-qubit gates ${gates.map((c) => c.join(" ")).join(", then ")}, with the same two-qubit gates between them.`}
        className="block h-auto w-full"
      >
        {Array.from({ length: QUBITS }, (_, q) => (
          <g key={q}>
            <text x={0} y={cy(q) + 4} className="fill-gray-400 font-mono text-[10px]">
              q{q}
            </text>
            <line x1={LEFT - 6} x2={WIDTH} y1={cy(q)} y2={cy(q)} className="stroke-gray-200" strokeWidth={1.5} />
          </g>
        ))}

        {CZ_LAYERS.map((pairs, layer) =>
          pairs.map(([a, b]) => {
            const x = cx(layer * 2 + 1);
            return (
              <g key={`${layer}-${a}`}>
                <line x1={x} x2={x} y1={cy(a)} y2={cy(b)} className="stroke-gray-800" strokeWidth={1.5} />
                <circle cx={x} cy={cy(a)} r={4} className="fill-gray-800" />
                <circle cx={x} cy={cy(b)} r={4} className="fill-gray-800" />
              </g>
            );
          }),
        )}

        {gates.map((column, layer) =>
          column.map((name, q) => {
            const x = cx(layer * 2);
            return (
              <g key={`${layer}-${q}`}>
                <rect
                  x={x - BOX / 2}
                  y={cy(q) - BOX / 2}
                  width={BOX}
                  height={BOX}
                  rx={3}
                  strokeWidth={1.5}
                  className="fill-white stroke-[var(--brand-tertiary)]"
                />
                <text
                  x={x}
                  y={cy(q) + 4}
                  textAnchor="middle"
                  className="fill-gray-700 font-mono text-[10px] font-semibold"
                >
                  {name}
                </text>
              </g>
            );
          }),
        )}
      </svg>
    </figure>
  );
}

export default function QciApproach() {
  return (
    <section className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center">
      <SectionHeading title="A new encoding for every run">
        Our approach, called encoder reseeding, changes how a program is
        encoded each time it runs. The choice comes from a secret random
        number, the seed. Without the seed, an attacker can&apos;t aim a fault
        at the encoding, so a fault that slipped through once is almost
        always caught the next time. The seed only picks the single-qubit
        gates. The two-qubit gates follow a fixed public pattern, so the
        operator can prepare the circuit without ever learning the seed.
      </SectionHeading>

      <div className="flex flex-col gap-6 default-radius bg-gray-50 p-5">
        <div className="grid gap-6 sm:grid-cols-2">
          {RUNS.map((run) => (
            <Encoder key={run.label} {...run} />
          ))}
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-gray-100 pt-4 text-xs text-gray-600">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block size-3 rounded-sm border-[1.5px] border-[var(--brand-tertiary)] bg-white" />
            Picked by the seed, different every run
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-gray-800" />
            Two-qubit gates, the same every run
          </span>
        </div>
      </div>
    </section>
  );
}
