import type { Metadata } from "next";
import { terms } from "@/content";
import { TermExplorer } from "@/components/TermExplorer";

export const metadata: Metadata = {
  title: "Biotechnology Encyclopedia",
  description:
    "Searchable A–Z encyclopedia of biotechnology, genetics, cell biology, aging, and medicine terminology with beginner-friendly definitions and scientific context.",
};

export default function EncyclopediaPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Biotechnology encyclopedia</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">A–Z for curious minds</h1>
        <p className="lead mt-4">
          Clear definitions, scientific explanations, applications, related ideas, and evidence
          context. Use the search or letter filters to navigate.
        </p>
        <TermExplorer terms={terms} />
      </div>
    </section>
  );
}