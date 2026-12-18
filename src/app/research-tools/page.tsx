import type { Metadata } from "next";
import Link from "next/link";
import { ResearchTools } from "@/components/ResearchTools";

export const metadata: Metadata = {
  title: "Advanced research tools",
  description:
    "Compare research records by evidence level and topic, review an evidence checklist, and export citation drafts or a CSV of filtered records.",
};

export default function ResearchToolsPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Advanced research tools</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Compare the evidence, not just the headline</h1>
        <p className="lead mt-4">
          Search the research records, filter by evidence level or topic, inspect what is known
          and uncertain, and export a citation draft or CSV for your own review. These are
          educational tools; they do not create new evidence or recommend a treatment.
        </p>
        <div className="mt-6">
          <ResearchTools />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link className="btn btn-ghost" href="/research/">
            Research hub
          </Link>
          <Link className="btn btn-ghost" href="/digest/">
            Daily digest
          </Link>
          <Link className="btn btn-ghost" href="/trials/">
            Clinical trials
          </Link>
        </div>
      </div>
    </section>
  );
}