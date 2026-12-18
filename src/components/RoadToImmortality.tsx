"use client";

import { useState } from "react";
import { EvidenceBadge } from "./EvidenceBadge";

const stages = [
  {
    id: "understand",
    title: "Understand aging",
    evidence: "established" as const,
    detail:
      "Aging is multifactorial. Hallmarks include genomic instability, telomere attrition, epigenetic changes, loss of proteostasis, mitochondrial dysfunction, senescence, stem cell exhaustion, altered communication, and inflammation. These interact; no single switch explains human aging.",
    challenges: "Measurement, causality, tissue specificity, and long human timelines.",
    emerging: "Multi-omics, biomarkers, model organisms, and longitudinal human studies.",
  },
  {
    id: "repair",
    title: "Repair and maintain",
    evidence: "preclinical" as const,
    detail:
      "DNA repair, protein quality control, mitochondrial maintenance, and cellular cleanup are essential. Enhancing them is an active research area, but broad interventions are not proven to extend human healthspan.",
    challenges: "Specificity, toxicity, delivery, and whether improving a repair pathway improves whole-organism function.",
    emerging: "Repair modulators, senomorphics, metabolic interventions, and biomarker-guided trials.",
  },
  {
    id: "regenerate",
    title: "Regenerate and replace",
    evidence: "preclinical" as const,
    detail:
      "Stem cells, organoids, scaffolds, and tissue engineering aim to restore or replace damaged tissue. Some cell therapies are established for specific indications; complex organ regeneration remains largely experimental.",
    challenges: "Vascularization, immune rejection, maturation, safety, cost, and scale.",
    emerging: "Organoids, bioprinting, engineered tissues, and targeted stem cell therapies.",
  },
  {
    id: "reprogram",
    title: "Reprogram and restore",
    evidence: "speculative" as const,
    detail:
      "Partial reprogramming can change cell state in models. Complete reprogramming carries risks including loss of identity and cancer-related concerns. Human reprogramming is not an established therapy.",
    challenges: "Control of timing and dose, targeting, reversibility, and long-term safety.",
    emerging: "Small-molecule reprogramming, transient delivery, and safety switches (investigational).",
  },
  {
    id: "validate",
    title: "Validate in humans",
    evidence: "human" as const,
    detail:
      "Only controlled human studies with functional and clinical endpoints can establish whether an intervention improves healthspan or lifespan. No intervention has been proven to make humans biologically immortal.",
    challenges: "Long trial durations, diverse populations, surrogate endpoints, and regulatory pathways.",
    emerging: "Adaptive trials, biomarkers, real-world evidence, and global collaboration.",
  },
];

export function RoadToImmortality() {
  const [activeId, setActiveId] = useState("understand");
  const active = stages.find((stage) => stage.id === activeId) ?? stages[0];

  return (
    <section id="road-to-immortality" className="section">
      <div className="shell">
        <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div>
            <p className="eyebrow">Interactive research roadmap</p>
            <h2 className="heading mt-3">The Road to Immortality</h2>
            <p className="lead mt-4">
              A staged view of the science. “Immortality” is a research aspiration, not a proven
              outcome; each stage shows what is established, preclinical, or speculative.
            </p>
          </div>
          <div className="disclaimer-box">
            <strong>Read this first</strong>
            <p className="mt-1 text-sm">
              No human intervention has been proven to make humans biologically immortal. Some
              approaches extend lifespan in animal models; human evidence is limited and often
              early. This is educational content, not medical advice.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="roadmap" role="group" aria-label="Road to Immortality stages">
            {stages.map((stage) => (
              <button
                key={stage.id}
                type="button"
                className="roadmap-step"
                aria-pressed={stage.id === active.id}
                onClick={() => setActiveId(stage.id)}
              >
                <span>
                  <span className="badge badge-muted">{stage.evidence}</span>
                  <h3 className="mt-2">{stage.title}</h3>
                </span>
                <span className="muted text-sm">{stage.challenges}</span>
              </button>
            ))}
          </div>

          <div className="roadmap-detail" aria-live="polite">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-xl">{active.title}</h3>
              <EvidenceBadge level={active.evidence} />
            </div>
            <p className="mt-3 text-sm text-[#d7e3df]">{active.detail}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="tiny uppercase tracking-[0.14em] text-emerald">Challenges</p>
                <p className="mt-1 text-sm text-[#cbd9d5]">{active.challenges}</p>
              </div>
              <div>
                <p className="tiny uppercase tracking-[0.14em] text-cyan">Emerging</p>
                <p className="mt-1 text-sm text-[#cbd9d5]">{active.emerging}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="roadmap-legend">
          <span><i className="text-emerald" /> Established science</span>
          <span><i className="text-cyan" /> Preclinical / animal</span>
          <span><i className="text-violet" /> Human research</span>
          <span><i className="text-amber" /> Early / uncertain</span>
          <span><i className="text-rose" /> Speculative / vision</span>
        </div>
      </div>
    </section>
  );
}