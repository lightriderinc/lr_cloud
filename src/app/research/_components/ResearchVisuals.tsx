import Image from "next/image";

// Illustrations for the research programmes, used on the landing cards and
// in each page's hero. Decorative: the text beside them says the same thing.
// Source exports: Files/visuals/04 Exports/research.

const SIZE = { width: 1100, height: 440 };

/** Qubit registers on wires, with a shield and check over the middle. */
export function IntegrityVisual() {
  return (
    <Image
      src="/research/qci.png"
      alt=""
      aria-hidden="true"
      {...SIZE}
      className="block h-auto w-full select-none"
    />
  );
}

/** A tensor grid with a path drawn through it, the way a sample is built. */
export function TensorVisual() {
  return (
    <Image
      src="/research/synthetic-data.png"
      alt=""
      aria-hidden="true"
      {...SIZE}
      className="block h-auto w-full select-none"
    />
  );
}
