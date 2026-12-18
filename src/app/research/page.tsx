import type { Metadata } from "next";
import { research } from "@/content";
import { ResearchCard } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Longevity & Research Hub",
  description: "Evidence notes on cellular senescence, senolytics, telomeres, reprogramming, DNA repair, mitochondria, biomarkers, organoids, and AI in aging research.",
};

export default function ResearchPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Longevity &amp; research hub</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">What the evidence says</h1>
        <p className="lead mt-4">
          Research notes distinguish established mechanisms, preclinical work, human studies,
          uncertainty, and speculation. These are educational summaries, not medical advice or
          recommendations.
        </p>
        <div className="disclaimer-box mt-2">
          <strong>No proven human immortality</strong>
          <p className="mt-1 text-sm">
            No intervention has been proven to make humans biologically immortal. Some approaches
            extend lifespan in animal models; human evidence is limited. Any experimental therapy
            should be discussed with a clinician and studied in regulated trials.
          </p>
        </div>
        <div className="research-grid mt-6">
          {research.map((item) => (
            <ResearchCard key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}