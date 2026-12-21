import SectionHeading from "@/components/solutions/SectionHeading";
import { MdArrowOutward } from "react-icons/md";

// Published work by other researchers that this programme builds on. Not
// Light Rider publications; the heading says so.
const PAPERS = [
  {
    title: "Unsupervised Generative Modeling Using Matrix Product States",
    text: "Showed that a chain of tensors can learn a dataset's patterns and generate new samples from it.",
    year: "2017",
    url: "https://arxiv.org/abs/1709.01662",
  },
  {
    title: "A Generative Modeling Approach for Benchmarking and Training Shallow Quantum Circuits",
    text: "Used quantum circuits as generative models that learn from data and produce new samples.",
    year: "2018",
    url: "https://arxiv.org/abs/1801.07686",
  },
];

export default function QsdFoundations() {
  return (
    <section>
      <SectionHeading title="Built on published science">
        Our work draws on research by other groups. These papers are not
        Light Rider publications.
      </SectionHeading>

      <ul className="grid gap-4 md:grid-cols-2">
        {PAPERS.map(({ title, text, year, url }) => (
          <li key={url} className="flex flex-col default-radius bg-gray-50 p-5">
            <h3 className="font-semibold leading-snug text-gray-800">{title}</h3>
            <p className="mt-1 text-sm text-gray-600">{text}</p>
            <div className="mt-auto flex items-center justify-between gap-4 pt-4">
              <span className="text-xs text-gray-400">arXiv, {year}</span>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-link inline-flex items-center gap-1 text-sm"
              >
                Read paper <MdArrowOutward />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
