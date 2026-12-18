import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { scientists } from "@/content";
import { EvidenceBadge } from "@/components/EvidenceBadge";

export function generateStaticParams() {
  return scientists.map((scientist) => ({ slug: scientist.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const scientist = scientists.find((item) => item.slug === slug);
  if (!scientist) return { title: "Scientist not found" };
  return {
    title: `${scientist.name} — Profile`,
    description: scientist.summary,
  };
}

export default async function ScientistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const scientist = scientists.find((item) => item.slug === slug);
  if (!scientist) notFound();

  return (
    <section className="section">
      <div className="shell">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div>
            <p className="eyebrow">{scientist.field}</p>
            <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">{scientist.name}</h1>
            <p className="lead mt-4">{scientist.summary}</p>
            <div className="hero-meta">
              <EvidenceBadge level={scientist.evidence} />
              <span className="badge badge-muted">{scientist.nationality}</span>
              <span className="badge badge-muted">{scientist.birth}–{scientist.death ?? "present"}</span>
            </div>
          </div>
          <div className="card p-4">
            <p className="tiny uppercase tracking-[0.14em] text-emerald">Why it matters</p>
            <p className="mt-2 text-sm text-[#d3ddd5]">{scientist.whyMatters}</p>
          </div>
        </div>

        <div className="prose mt-10">
          <h2>Biography</h2>
          <p>{scientist.bio}</p>

          <h2>Discoveries and contributions</h2>
          <ul>
            {scientist.discoveries.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Selected publications</h2>
          <ul>
            {scientist.publications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Timeline</h2>
          <div className="mt-3 grid gap-2">
            {scientist.timeline.map((event) => (
              <div key={`${event.year}-${event.event}`} className="rapid">
                <span className="mono text-emerald">{event.year}</span>
                <p className="mt-1 text-sm">{event.event}</p>
              </div>
            ))}
          </div>

          <h2>Evidence context</h2>
          <p>
            This profile is an educational summary. Historical details can be nuanced; selected
            publications are representative, not exhaustive.
          </p>
        </div>
      </div>
    </section>
  );
}