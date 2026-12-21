import SectionHeading from "@/components/solutions/SectionHeading";
import { SOLUTIONS } from "@/lib/solutions";
import Link from "next/link";
import { MdArrowForward } from "react-icons/md";

// Light Rider's security work, by what each part protects.
const DOMAINS: { name: string; protects: string; href?: string; current?: boolean }[] = [
  {
    name: "Post-quantum cryptography",
    protects: "Protects information from attackers with quantum computers.",
    href: SOLUTIONS.pqc.href,
  },
  {
    name: "Quantum Computational Integrity",
    protects: "Protects the calculations quantum computers perform.",
    current: true,
  },
  {
    name: "Quantum physical-layer security",
    protects: "Protects information in transit with security rooted in physics.",
  },
  {
    name: "Quantum entropy",
    protects: "Strengthens the randomness that keys and security systems depend on.",
    href: SOLUTIONS.entropy.href,
  },
];

export default function QciFits() {
  return (
    <section className="grid gap-10 lg:grid-cols-[2fr_3fr]">
      <SectionHeading title="Where QCI fits">
        Each part of Light Rider&apos;s security work protects something
        different. QCI covers what the others can&apos;t reach: the
        computation itself.
      </SectionHeading>

      <ul className="divide-y divide-gray-100 overflow-hidden default-radius border border-gray-100">
        {DOMAINS.map(({ name, protects, href, current }) => {
          const classes = `flex items-center gap-4 px-5 py-4 ${current ? "bg-gray-50" : "bg-white"}`;
          const body = (
            <>
              <span className="flex flex-1 flex-col">
                <span className={`font-semibold ${current ? "color-brand-primary" : "text-gray-800"}`}>
                  {name}
                </span>
                <span className="mt-0.5 text-sm text-gray-600">{protects}</span>
              </span>
              {href && (
                <MdArrowForward className="shrink-0 text-gray-300 transition-colors group-hover:text-[var(--brand-primary)]" />
              )}
            </>
          );
          return (
            <li key={name} aria-current={current ? "page" : undefined}>
              {href ? (
                <Link href={href} className={`group ${classes} transition-colors hover:bg-gray-50`}>
                  {body}
                </Link>
              ) : (
                <div className={classes}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
