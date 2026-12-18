import type { Metadata } from "next";
import { simulations } from "@/content";
import { SimulationCard } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Interactive Biology Lab",
  description: "Interactive models of DNA replication, CRISPR, cell division, telomere shortening, protein synthesis, stem cell differentiation, DNA repair, and cellular aging.",
};

export default function SimulationsPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Interactive biology lab</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Explore mechanisms, not just facts</h1>
        <p className="lead mt-4">
          These simplified models help you test ideas and see relationships. Use the sliders to change the
          inputs, and press <strong>Play</strong> where available to animate the process. They are teaching
          tools, not clinical simulators or predictions. Read the assumptions and limitations for
          each model.
        </p>
        <div className="sim-grid mt-8">
          {simulations.map((simulation) => (
            <SimulationCard key={simulation.slug} simulation={simulation} />
          ))}
        </div>
      </div>
    </section>
  );
}