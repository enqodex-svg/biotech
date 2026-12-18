import type { Metadata } from "next";
import Link from "next/link";
import { anatomySystems } from "@/content";
import { BodyExplorer } from "@/components/BodyExplorer";

export const metadata: Metadata = {
  title: "Anatomy Explorer",
  description: "An interactive 2D anatomy explorer for circulatory, respiratory, nervous, skeletal, and digestive systems.",
};

export default function AnatomyPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Anatomy explorer</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">A body, system by system</h1>
        <p className="lead mt-4">
          Explore simplified 2D system overviews. This is an educational schematic, not a medical
          atlas or diagnostic tool. Full 3D anatomy requires validated, licensed models and clinical
          review.
        </p>
        <div className="mt-6">
          <BodyExplorer systems={anatomySystems} />
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {anatomySystems.map((system) => (
            <Link key={system.slug} href={`/anatomy/${system.slug}/`} className="card card-hover rapid">
              <h2 className="text-lg">{system.name}</h2>
              <p className="text-sm text-[#d3ddd5]">{system.description}</p>
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan">
                Explore system <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}