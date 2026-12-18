import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { terms } from "@/content";
import { EvidenceBadge } from "@/components/EvidenceBadge";

export function generateStaticParams() {
  return terms.map((term) => ({ slug: term.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const term = terms.find((item) => item.slug === slug);
  if (!term) return { title: "Term not found" };
  return {
    title: `${term.term} — Encyclopedia`,
    description: term.definition,
  };
}

export default async function TermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const term = terms.find((item) => item.slug === slug);
  if (!term) notFound();

  return (
    <section className="section">
      <div className="shell">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div>
            <p className="eyebrow">{term.category}</p>
            <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">{term.term}</h1>
            <p className="lead mt-4">{term.definition}</p>
            <div className="hero-meta">
              <EvidenceBadge level={term.evidence} />
              <span className="badge badge-muted">Educational reference</span>
            </div>
          </div>
          <div className="card p-4">
            <p className="tiny uppercase tracking-[0.14em] text-emerald">Quick answer</p>
            <p className="mt-2 text-sm text-[#cbd9d5]">{term.definition}</p>
          </div>
        </div>

        <div className="prose mt-10">
          <h2>Detailed explanation</h2>
          <p>{term.explanation}</p>

          <h2>Applications</h2>
          <ul>
            {term.applications.map((application) => (
              <li key={application}>{application}</li>
            ))}
          </ul>

          <h2>Related ideas</h2>
          <p>{term.related.join(" · ")}</p>

          <h2>References</h2>
          <ul>
            {term.references.map((reference) => (
              <li key={reference}>{reference}</li>
            ))}
          </ul>

          <h2>Evidence context</h2>
          <p>
            This entry uses an evidence label to describe the general scientific status of the
            concept. It is not a claim that a specific intervention or clinical result is proven.
          </p>
        </div>
      </div>
    </section>
  );
}