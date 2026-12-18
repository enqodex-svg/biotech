import type { Metadata } from "next";
import { knowledgeGraph } from "@/content";
import { KnowledgeMap } from "@/components/KnowledgeMap";

export const metadata: Metadata = {
  title: "Knowledge map",
  description: "An interactive map of biotechnology, cell biology, aging, tools, and therapy concepts.",
};

export default function KnowledgeMapPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Interactive knowledge map</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">See how the ideas connect</h1>
        <p className="lead mt-4">
          Explore relationships between molecules, cells, processes, tools, and aging concepts.
          Select a node or use the list. The map is a teaching model, not a definitive ontology.
        </p>
        <div className="mt-6">
          <KnowledgeMap graph={knowledgeGraph} />
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="rapid"><strong>Nodes</strong><p className="text-sm">{knowledgeGraph.nodes.length} concepts.</p></div>
          <div className="rapid"><strong>Connections</strong><p className="text-sm">{knowledgeGraph.edges.length} labelled relationships.</p></div>
          <div className="rapid"><strong>Filters</strong><p className="text-sm">Group by foundations, cells, regulation, tools, aging, or therapy.</p></div>
        </div>
      </div>
    </section>
  );
}