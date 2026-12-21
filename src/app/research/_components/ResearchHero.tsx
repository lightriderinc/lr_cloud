import PageHero from "@/components/solutions/PageHero";

export default function ResearchHero() {
  return (
    <PageHero>
      <div className="flex max-w-3xl flex-col gap-3">
        <h1 className="hero font-semibold leading-tight text-gray-800">
          Research for the{" "}
          <span className="text-brand-gradient">quantum era.</span>
        </h1>
        <p className="text-lg text-gray-700">
          Light Rider builds quantum computing, quantum randomness and
          post-quantum security. Our research looks at what comes next.
        </p>
        <p className="max-w-2xl text-sm text-gray-600">
          As quantum computers grow, two questions become pressing: can we
          trust the results they return, and can quantum methods help produce
          the data AI learns from? These are the problems we&apos;re working
          on, alongside universities and research partners.
        </p>
      </div>
    </PageHero>
  );
}
