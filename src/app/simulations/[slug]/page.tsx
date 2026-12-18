import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { simulations } from "@/content";
import { SimulationLab } from "@/components/SimulationLab";
import { EvidenceBadge } from "@/components/EvidenceBadge";

export function generateStaticParams() {
  return simulations.map((simulation) => ({ slug: simulation.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const simulation = simulations.find((item) => item.slug === slug);
  if (!simulation) return { title: "Simulation not found" };
  return {
    title: `${simulation.title} — Interactive Model`,
    description: simulation.summary,
  };
}

export default async function SimulationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const simulation = simulations.find((item) => item.slug === slug);
  if (!simulation) notFound();

  return (
    <section className="section">
      <div className="shell">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div>
            <p className="eyebrow">Interactive model · {simulation.kind}</p>
            <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">{simulation.title}</h1>
            <p className="lead mt-4">{simulation.summary}</p>
            <div className="hero-meta">
              <EvidenceBadge level={simulation.evidence} />
              <span className="badge badge-muted">Teaching model</span>
              <span className="badge badge-muted">Not a clinical simulator</span>
            </div>
          </div>
          <div className="card p-4">
            <p className="tiny uppercase tracking-[0.14em] text-emerald">How to use</p>
            <p className="mt-2 text-sm text-[#d3ddd5]">
              Move the controls and watch the readouts. Press <strong>Play · model</strong> where available to animate
              the process; Reset returns to the model defaults. The model is intentionally simplified.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <SimulationLab sim={simulation} />
        </div>

        <div className="prose mt-8">
          <h2>What the model shows</h2>
          <p>{simulation.whatItShows}</p>
          <h2>Assumptions</h2>
          <p>{simulation.assumptions}</p>
          <h2>Limitations</h2>
          <p>{simulation.limitations}</p>
        </div>
      </div>
    </section>
  );
}