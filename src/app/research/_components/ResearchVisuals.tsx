// Static illustrations for the research cards: decorative, so hidden from
// screen readers (the card text says the same thing).

const LINE = "stroke-[var(--gray-100)]";
const BOX = "fill-white stroke-[var(--gray-200)]";

/** Qubit registers on wires, one faulty, with a shield over the middle. */
export function IntegrityVisual() {
  const rows = [30, 62, 94, 126, 158];
  const cols = [40, 100, 160, 300, 360, 420];
  return (
    <svg viewBox="0 0 460 190" aria-hidden="true" className="block h-auto w-full">
      {rows.map((y) => (
        <line key={y} x1={10} x2={450} y1={y} y2={y} className={LINE} strokeWidth={1.5} />
      ))}
      {rows.map((y, r) =>
        cols.map((x, c) => {
          const shift = (r + c) % 2 ? 14 : -14;
          const faulty = r === 1 && c === 1;
          return (
            <rect
              key={`${r}-${c}`}
              x={x + shift - 10}
              y={y - 10}
              width={20}
              height={20}
              rx={2}
              strokeWidth={1.5}
              className={
                faulty ? "fill-red-50 stroke-[var(--brand-primary)]" : BOX
              }
            />
          );
        }),
      )}
      <path
        d="M230 22 L280 40 V92 C280 128 258 152 230 166 C202 152 180 128 180 92 V40 Z"
        strokeWidth={2.5}
        className="fill-white stroke-[var(--brand-tertiary)]"
      />
      <path
        d="M208 94 L224 110 L254 78"
        fill="none"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-[var(--brand-tertiary)]"
      />
    </svg>
  );
}

/** A tensor grid with a path drawn through it, the way a sample is built. */
export function TensorVisual() {
  const xs = [40, 103, 166, 229, 292, 355, 418];
  const ys = [30, 62, 94, 126, 158];
  // Filled nodes: the "learned" weights.
  const filled = new Set(["0-0", "0-3", "0-6", "1-2", "1-5", "2-1", "2-4", "3-0", "3-3", "3-6", "4-2", "4-5"]);
  const path = `M${xs[0]} ${ys[1]} H${xs[2]} V${ys[2]} H${xs[4]} V${ys[3]} H${xs[6]}`;
  return (
    <svg viewBox="0 0 460 190" aria-hidden="true" className="block h-auto w-full">
      {ys.map((y) => (
        <line key={`h${y}`} x1={20} x2={440} y1={y} y2={y} className={LINE} strokeWidth={1.5} />
      ))}
      {xs.map((x) => (
        <line key={`v${x}`} x1={x} x2={x} y1={14} y2={174} className={LINE} strokeWidth={1.5} />
      ))}
      <path
        d={path}
        fill="none"
        strokeWidth={3}
        strokeLinejoin="round"
        className="stroke-[var(--brand-tertiary)]"
      />
      {ys.map((y, r) =>
        xs.map((x, c) => (
          <rect
            key={`${r}-${c}`}
            x={x - 9}
            y={y - 9}
            width={18}
            height={18}
            rx={2}
            strokeWidth={1.5}
            className={filled.has(`${r}-${c}`) ? "fill-gray-700 stroke-gray-700" : BOX}
          />
        )),
      )}
    </svg>
  );
}
