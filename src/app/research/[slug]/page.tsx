import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { research } from "@/content";
import { EvidenceBadge } from "@/components/EvidenceBadge";

export function generateStaticParams() {
  return research.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = research.find((entry) => entry.slug === slug);
  if (!item) return { title: "Research note not found" };
  return {
    title: `${item.title} — Research`,
    description: item.summary,
  };
}

export default async function ResearchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = research.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <section className="section">
      <div className="shell">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div>
            <p className="eyebrow">{item.topic}</p>
            <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">{item.title}</h1>
            <p className="lead mt-4">{item.summary}</p>
            <div className="hero-meta">
              <EvidenceBadge level={item.evidence} />
              <span className="badge badge-muted">Educational research note</span>
              <span className="badge badge-muted">Not medical advice</span>
            </div>
          </div>
          <div className="card p-4">
            <p className="tiny uppercase tracking-[0.14em] text-emerald">Evidence status</p>
            <p className="mt-2 text-sm text-[#d3ddd5]">
              This note summarizes a research area, not a single trial. Read the uncertainty and
              watch-for sections before drawing conclusions.
            </p>
          </div>
        </div>

        <div className="prose mt-10">
          <h2>What is known</h2>
          <p>{item.whatKnown}</p>

          <h2>What is uncertain</h2>
          <p>{item.whatUncertain}</p>

          <h2>What to watch</h2>
          <p>{item.watchFor}</p>

          <h2>Sources and further reading</h2>
          <ul>
            {item.sources.map((source) => (
              <li key={source}>{source}</li>
            ))}
          </ul>

          <h2>Safety and interpretation</h2>
          <p>
            Preclinical findings are hypotheses for human research. Experimental therapies are not
            proven. Do not use this page to choose or stop a treatment. Talk with a qualified
            clinician and, where relevant, a clinical trial team.
          </p>
        </div>
      </div>
    </section>
  );
}