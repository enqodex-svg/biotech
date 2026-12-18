import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { anatomySystems } from "@/content";
import { BodyExplorer } from "@/components/BodyExplorer";

export function generateStaticParams() {
  return anatomySystems.map((system) => ({ slug: system.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const system = anatomySystems.find((item) => item.slug === slug);
  if (!system) return { title: "System not found" };
  return {
    title: `${system.name} — Anatomy Explorer`,
    description: system.description,
  };
}

export default async function AnatomyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const system = anatomySystems.find((item) => item.slug === slug);
  if (!system) notFound();

  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Anatomy explorer · {system.shortName}</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">{system.name}</h1>
        <p className="lead mt-4">{system.description}</p>
        <div className="mt-6">
          <BodyExplorer systems={anatomySystems} />
        </div>
        <div className="prose mt-8">
          <h2>Overview</h2>
          <p>{system.overview}</p>
          <h2>Structures</h2>
          <ul>
            {system.organs.map((organ) => (
              <li key={organ.name}>
                <strong>{organ.name}.</strong> {organ.note}
              </li>
            ))}
          </ul>
          <h2>Educational note</h2>
          <p>{system.educatorNote}</p>
        </div>
      </div>
    </section>
  );
}