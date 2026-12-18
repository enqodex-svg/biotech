"use client";

import { useMemo, useState } from "react";
import type { Simulation } from "@/content/types";
import { EvidenceBadge } from "./EvidenceBadge";

function Bar({ label, value, tone = "emerald" }: { label: string; value: number; tone?: string }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span>{label}</span>
        <span className="mono text-emerald">{Math.round(pct)}%</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full ${
            tone === "rose" ? "bg-rose" : tone === "amber" ? "bg-amber" : "bg-emerald"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function Diagram({ sim, values }: { sim: Simulation; values: Record<string, number> }) {
  const rate = values.rate ?? 5;
  const fidelity = values.fidelity ?? 8;
  const specificity = values.specificity ?? 8;
  const progress = values.progress ?? 25;
  const divisions = values.divisions ?? 20;
  const damage = values.damage ?? 30;
  const repair = values.repair ?? 70;
  const stress = values.stress ?? 45;
  const signal = values.signal ?? 40;

  if (sim.kind === "dna") {
    return (
      <svg viewBox="0 0 520 360" role="img" aria-label="DNA replication diagram">
        <rect width="520" height="360" fill="#06130f" />
        <path d="M80 80c90 90 90 200 0 290M440 80c-90 90-90 200 0 290" fill="none" stroke="#4fb3ad" strokeWidth="5" strokeLinecap="round" />
        <path d="M120 120c60 50 60 120 0 170M400 120c-60 50-60 120 0 170" fill="none" stroke="#8fd6b4" strokeWidth="2" strokeOpacity=".6" />
        <path d="M180 150h160M340 150h-160" stroke="#e0a95b" strokeWidth="4" strokeDasharray="8 6" />
        <circle cx="260" cy="180" r="28" fill="rgba(224,169,91,0.15)" stroke="#e0a95b" />
        <text x="260" y="190" textAnchor="middle" fill="#ffe1a1" fontSize="14">fork</text>
        <text x="260" y="330" textAnchor="middle" fill="#9db7b1" fontSize="13">
          simplified fork · rate {rate}/10 · fidelity {fidelity}/10
        </text>
      </svg>
    );
  }

  if (sim.kind === "crispr") {
    return (
      <svg viewBox="0 0 520 360" role="img" aria-label="CRISPR targeting diagram">
        <rect width="520" height="360" fill="#06130f" />
        <rect x="70" y="120" width="380" height="90" rx="14" fill="rgba(79,179,173,0.08)" stroke="#4fb3ad" />
        <path d="M110 165h120M230 165h120M350 165h70" stroke="#8fd6b4" strokeWidth="4" />
        <rect x="190" y="60" width="140" height="44" rx="10" fill="rgba(216,189,143,0.14)" stroke="#d8bd8f" />
        <text x="260" y="90" textAnchor="middle" fill="#d9ccff" fontSize="14">guide RNA</text>
        <path d="M260 104v30" stroke="#d8bd8f" />
        <rect x="210" y="245" width="100" height="45" rx="10" fill="rgba(224,169,91,0.12)" stroke="#e0a95b" />
        <text x="260" y="274" textAnchor="middle" fill="#ffe1a1" fontSize="13">Cas</text>
        <path d="M260 245v-25" stroke="#e0a95b" />
        <text x="260" y="330" textAnchor="middle" fill="#9db7b1" fontSize="13">
          specificity {specificity}/10 · cut {values.cutEfficiency ?? 7}/10
        </text>
      </svg>
    );
  }

  if (sim.kind === "cell") {
    const phase = progress < 25 ? "Interphase" : progress < 50 ? "Prophase" : progress < 75 ? "Metaphase" : "Anaphase/Telophase";
    return (
      <svg viewBox="0 0 520 360" role="img" aria-label="Cell division diagram">
        <rect width="520" height="360" fill="#06130f" />
        <circle cx="260" cy="180" r="110" fill="rgba(143,214,180,0.08)" stroke="#8fd6b4" />
        <circle cx="260" cy="180" r="55" fill="rgba(79,179,173,0.1)" stroke="#4fb3ad" />
        <path d="M210 180h100M235 150l50 60M235 210l50-60" stroke="#e0a95b" strokeWidth="4" />
        <text x="260" y="330" textAnchor="middle" fill="#9db7b1" fontSize="13">
          {phase} · progress {Math.round(progress)}%
        </text>
      </svg>
    );
  }

  if (sim.kind === "telomere") {
    const length = Math.max(8, 100 - divisions * 0.9);
    return (
      <svg viewBox="0 0 520 360" role="img" aria-label="Telomere shortening diagram">
        <rect width="520" height="360" fill="#06130f" />
        <rect x="110" y="140" width="300" height="45" rx="12" fill="rgba(255,255,255,0.06)" stroke="#5b7773" />
        <rect x="110" y="140" width={`${length * 2.6}%`} height="45" rx="12" fill="rgba(143,214,180,0.55)" />
        <text x="260" y="330" textAnchor="middle" fill="#9db7b1" fontSize="13">
          telomere length {Math.round(length)}% · divisions {divisions}
        </text>
      </svg>
    );
  }

  if (sim.kind === "protein") {
    return (
      <svg viewBox="0 0 520 360" role="img" aria-label="Protein synthesis diagram">
        <rect width="520" height="360" fill="#06130f" />
        <rect x="80" y="90" width="180" height="45" rx="10" fill="rgba(79,179,173,0.1)" stroke="#4fb3ad" />
        <text x="170" y="118" textAnchor="middle" fill="#cfeeff" fontSize="13">mRNA</text>
        <circle cx="360" cy="150" r="70" fill="rgba(143,214,180,0.1)" stroke="#8fd6b4" />
        <text x="360" y="155" textAnchor="middle" fill="#b9ffdf" fontSize="13">ribosome</text>
        <path d="M260 150h70M430 150h50" stroke="#e0a95b" />
        <text x="260" y="330" textAnchor="middle" fill="#9db7b1" fontSize="13">
          rate {rate}/10 · fidelity {fidelity}/10
        </text>
      </svg>
    );
  }

  if (sim.kind === "stem") {
    return (
      <svg viewBox="0 0 520 360" role="img" aria-label="Stem cell differentiation diagram">
        <rect width="520" height="360" fill="#06130f" />
        <circle cx="200" cy="180" r="70" fill="rgba(79,179,173,0.1)" stroke="#4fb3ad" />
        <text x="200" y="185" textAnchor="middle" fill="#cfeeff" fontSize="14">stem</text>
        <path d="M270 180h90" stroke="#8fd6b4" strokeWidth="4" />
        <circle cx="420" cy="140" r="55" fill="rgba(143,214,180,0.1)" stroke="#8fd6b4" />
        <circle cx="420" cy="250" r="55" fill="rgba(216,189,143,0.1)" stroke="#d8bd8f" />
        <text x="420" y="145" textAnchor="middle" fill="#b9ffdf" fontSize="12">lineage</text>
        <text x="420" y="255" textAnchor="middle" fill="#d9ccff" fontSize="12">lineage</text>
        <text x="260" y="330" textAnchor="middle" fill="#9db7b1" fontSize="13">
          signal {Math.round(signal)}% · differentiation is simplified
        </text>
      </svg>
    );
  }

  if (sim.kind === "repair") {
    const risk = Math.max(0, Math.min(100, damage - repair + 20));
    return (
      <svg viewBox="0 0 520 360" role="img" aria-label="DNA repair diagram">
        <rect width="520" height="360" fill="#06130f" />
        <text x="110" y="150" fill="#9db7b1" fontSize="14">Damage</text>
        <rect x="210" y="130" width={`${damage * 2.2}%`} height="26" rx="13" fill="rgba(229,139,124,0.7)" />
        <text x="110" y="230" fill="#9db7b1" fontSize="14">Repair</text>
        <rect x="210" y="210" width={`${repair * 2.2}%`} height="26" rx="13" fill="rgba(143,214,180,0.7)" />
        <text x="260" y="330" textAnchor="middle" fill="#9db7b1" fontSize="13">
          mutation risk {Math.round(risk)}%
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 520 360" role="img" aria-label="Cellular aging diagram">
      <rect width="520" height="360" fill="#06130f" />
      <circle cx="260" cy="170" r="105" fill="rgba(216,189,143,0.08)" stroke="#d8bd8f" />
      <text x="260" y="170" textAnchor="middle" fill="#d9ccff" fontSize="15">cell</text>
      <text x="260" y="330" textAnchor="middle" fill="#9db7b1" fontSize="13">
        stress {Math.round(stress)}% · repair {Math.round(repair)}%
      </text>
    </svg>
  );
}

export function SimulationLab({ sim }: { sim: Simulation }) {
  const initial = useMemo(() => {
    const state: Record<string, number> = {};
    sim.controls.forEach((control) => {
      state[control.id] = control.value;
    });
    return state;
  }, [sim]);

  const [values, setValues] = useState<Record<string, number>>(initial);

  const update = (id: string, value: number) => {
    setValues((current) => ({ ...current, [id]: value }));
  };

  const reset = () => setValues(initial);

  const readouts = useMemo(() => {
    switch (sim.kind) {
      case "dna":
        return [
          { label: "Replication rate", value: `${values.rate ?? 5}/10` },
          { label: "Fidelity", value: `${values.fidelity ?? 8}/10` },
          { label: "Model status", value: "Simplified fork" },
        ];
      case "crispr":
        return [
          { label: "Specificity", value: `${values.specificity ?? 8}/10` },
          { label: "Cut efficiency", value: `${values.cutEfficiency ?? 7}/10` },
          { label: "Safety readout", value: "Not a clinical predictor" },
        ];
      case "cell":
        return [
          { label: "Cycle progress", value: `${Math.round(values.progress ?? 25)}%` },
          { label: "Chromosomes", value: "Simplified" },
          { label: "Checkpoint", value: "Not modeled" },
        ];
      case "telomere": {
        const length = Math.max(8, 100 - (values.divisions ?? 20) * 0.9);
        return [
          { label: "Telomere length", value: `${Math.round(length)}%` },
          { label: "Divisions", value: `${values.divisions ?? 20}` },
          { label: "Teaching status", value: "Not a clinical measure" },
        ];
      }
      case "protein":
        return [
          { label: "Synthesis rate", value: `${values.rate ?? 6}/10` },
          { label: "Fidelity", value: `${values.fidelity ?? 9}/10` },
          { label: "Protein status", value: "Simplified" },
        ];
      case "stem":
        return [
          { label: "Signal", value: `${Math.round(values.signal ?? 40)}%` },
          { label: "Stem state", value: "Modeled" },
          { label: "Lineage", value: "Simplified" },
        ];
      case "repair":
        return [
          { label: "Damage load", value: `${values.damage ?? 30}%` },
          { label: "Repair capacity", value: `${values.repair ?? 70}%` },
          { label: "Mutation risk", value: `${Math.max(0, Math.min(100, (values.damage ?? 30) - (values.repair ?? 70) + 20))}%` },
        ];
      case "aging":
        return [
          { label: "Stress", value: `${values.stress ?? 45}%` },
          { label: "Maintenance", value: `${values.repair ?? 65}%` },
          { label: "Model status", value: "Simplified" },
        ];
      default:
        return [{ label: "Readout", value: "—" }];
    }
  }, [sim.kind, values]);

  return (
    <section className="sim-shell">
      <div className="sim-stage">
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="sim-canvas">
            <Diagram sim={sim} values={values} />
          </div>

          <div className="sim-controls">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Interactive model</p>
                <h2 className="mt-1 text-2xl">{sim.title}</h2>
              </div>
              <EvidenceBadge level={sim.evidence} />
            </div>
            <p className="text-sm text-[#cbd9d5]">{sim.summary}</p>

            <div className="grid gap-3">
              {sim.controls.map((control) => (
                <label key={control.id} className="control">
                  <span className="flex items-center justify-between gap-3">
                    <span>{control.label}</span>
                    <output className="mono text-emerald">
                      {values[control.id] ?? control.value} {control.unit}
                    </output>
                  </span>
                  <input
                    type="range"
                    min={control.min}
                    max={control.max}
                    step={control.step}
                    value={values[control.id] ?? control.value}
                    onChange={(event) => update(control.id, Number(event.target.value))}
                    aria-label={control.label}
                  />
                </label>
              ))}
            </div>

            <div className="readout-grid">
              {readouts.map((readout) => (
                <div className="readout" key={readout.label}>
                  <span>{readout.label}</span>
                  <strong>{readout.value}</strong>
                </div>
              ))}
            </div>

            <button type="button" className="btn btn-ghost justify-self-start" onClick={reset}>
              Reset model
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rapid"><strong>What it shows</strong><p>{sim.whatItShows}</p></div>
          <div className="rapid"><strong>Assumptions</strong><p>{sim.assumptions}</p></div>
          <div className="rapid"><strong>Limitations</strong><p>{sim.limitations}</p></div>
        </div>
      </div>
    </section>
  );
}