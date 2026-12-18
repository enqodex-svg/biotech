import type { Metadata } from "next";
import { history } from "@/content";
import { EvidenceBadge } from "@/components/EvidenceBadge";

export const metadata: Metadata = {
  title: "Biology timeline",
  description: "A concise history of key discoveries in cell biology, genetics, DNA, CRISPR, and longevity research.",
};

export default function HistoryPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">History timeline</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Milestones that shaped the life sciences</h1>
        <p className="lead mt-4">
          A compact timeline of foundational discoveries and recent advances. Dates and attributions
          are simplified for education; historical details are often nuanced.
        </p>
        <div className="mt-8 grid gap-3">
          {history.map((event) => (
            <article key={`${event.year}-${event.title}`} className="card p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="mono text-emerald">{event.year}</span>
                <EvidenceBadge level={event.evidence} />
              </div>
              <h2 className="mt-2 text-xl">{event.title}</h2>
              <p className="text-sm text-[#d3ddd5]">{event.event}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}