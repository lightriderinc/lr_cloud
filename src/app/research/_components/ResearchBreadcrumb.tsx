import Link from "next/link";
import { MdChevronRight } from "react-icons/md";

// Breadcrumb for the research pages, matching the solution pages' heroes.
export default function ResearchBreadcrumb({ current }: { current?: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-gray-400">
      <Link href="/" className="hover:text-gray-700">
        Light Rider Cloud
      </Link>
      <MdChevronRight />
      {current ? (
        <>
          <Link href="/research" className="hover:text-gray-700">
            Research
          </Link>
          <MdChevronRight />
          <span className="text-gray-600">{current}</span>
        </>
      ) : (
        <span className="text-gray-600">Research</span>
      )}
    </nav>
  );
}
