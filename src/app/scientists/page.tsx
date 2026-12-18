import type { Metadata } from "next";
import { scientists } from "@/content";
import { ScientistCard } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Great Biologists",
  description: "Profiles of influential scientists in biology, genetics, CRISPR, stem cells, telomeres, and microbiology.",
};

export default function ScientistsPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Scientists and discoveries</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">People behind the ideas</h1>
        <p className="lead mt-4">
          Profiles connect biographies, discoveries, selected publications, and timelines. Scientific
          history is complex; these are concise educational summaries, not full biographies.
        </p>
        <div className="scientist-grid mt-8">
          {scientists.map((scientist) => (
            <ScientistCard key={scientist.slug} scientist={scientist} />
          ))}
        </div>
      </div>
    </section>
  );
}