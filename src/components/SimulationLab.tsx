"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { Simulation } from "@/content/types";
import { EvidenceBadge } from "./EvidenceBadge";

function PlayButton({
  playing,
  onToggle,
  label,
}: {
  playing: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button type="button" className="btn btn-ghost" onClick={onToggle} aria-pressed={playing}>
      {playing ? "Pause" : "Play"} · {label}
    </button>
  );
}

function Formula({ children }: { children: ReactNode }) {
  return (
    <div className="rapid mt-1">
      <strong>Teaching formula</strong>
      <p className="text-sm">{children}</p>
    </div>
  );
}

function Diagram({
  sim,
  values,
  tick,
}: {
  sim: Simulation;
  values: Record<string, number>;
  tick: number;
}) {
  const rate = values.rate ?? 5;
  const fidelity = values.fidelity ?? 8;
  const specificity = values.specificity ?? 8;
  const cutEfficiency = values.cutEfficiency ?? 7;
  const progress = values.progress ?? 25;
  const divisions = values.divisions ?? 20;
  const damage = values.damage ?? 30;
  const repair = values.repair ?? 70;
  const stress = values.stress ?? 45;
  const signal = values.signal ?? 40;

  if (sim.kind === "dna") {
    const fork = 80 + ((tick === 0 ? 25 : tick % 100) / 100) * 400;
    const errorPressure = ((10 - fidelity) / 10) * 100;
    const errorCount = Math.round(((10 - fidelity) / 10) * 18);
    return (
      <svg viewBox="0 0 560 420" role="img" aria-label="DNA replication fork with error markers">
        <rect width="560" height="420" fill="#06130f" />
        <text x="280" y="38" textAnchor="middle" fill="#9db7b1" fontSize="15">
          DNA replication · simplified fork
        </text>
        <path d="M70 140c80-45 160 45 240 0s160-30 210 10" fill="none" stroke="#4fb3ad" strokeWidth="5" strokeLinecap="round" />
        <path d="M70 230c80-45 160 45 240 0s160-30 210 10" fill="none" stroke="#8fd6b4" strokeWidth="3" strokeOpacity=".65" strokeLinecap="round" />
        <line x1={fork} y1="82" x2={fork} y2="278" stroke="#e0a95b" strokeWidth="4" strokeDasharray="7 6" />
        <rect x="80" y="118" width={Math.max(0, fork - 80)} height="24" rx="12" fill="rgba(143,214,180,0.42)" />
        <rect x="80" y="208" width={Math.max(0, fork - 80)} height="24" rx="12" fill="rgba(79,179,173,0.3)" />
        {Array.from({ length: errorCount }, (_, index) => {
          const x = 120 + (index % 9) * 42;
          const y = 150 + Math.floor(index / 9) * 34;
          return (
            <g key={index}>
              <path d={`M${x - 5} ${y - 5} l10 10M${x + 5} ${y - 5} l-10 10`} stroke="#e58b7c" strokeWidth="3" strokeLinecap="round" />
            </g>
          );
        })}
        <text x="280" y="360" textAnchor="middle" fill="#9db7b1" fontSize="14">
          rate {rate}/10 · fidelity {fidelity}/10 · error pressure {Math.round(errorPressure)}%
        </text>
        <text x="280" y="388" textAnchor="middle" fill="#6f8a85" fontSize="12">
          Red marks are a teaching error count, not a mutation rate.
        </text>
      </svg>
    );
  }

  if (sim.kind === "crispr") {
    const offPressure = ((10 - specificity) / 10) * 100;
    const offSites = Math.round((offPressure / 100) * 8);
    const cut = (cutEfficiency / 10) * 100;
    const offPositions = [140, 220, 330, 410, 470, 510];
    return (
      <svg viewBox="0 0 560 420" role="img" aria-label="CRISPR targeting with off-target sites">
        <rect width="560" height="420" fill="#06130f" />
        <text x="280" y="38" textAnchor="middle" fill="#9db7b1" fontSize="15">
          CRISPR targeting · simplified
        </text>
        <path d="M70 245h420" stroke="#8fd6b4" strokeWidth="7" strokeLinecap="round" />
        <rect x="225" y="205" width="110" height="80" rx="12" fill="rgba(224,169,91,0.12)" stroke="#e0a95b" />
        <text x="280" y="250" textAnchor="middle" fill="#ffe1a1" fontSize="13">target</text>
        <rect x="225" y="140" width="110" height="42" rx="10" fill="rgba(216,189,143,0.14)" stroke="#d8bd8f" />
        <text x="280" y="167" textAnchor="middle" fill="#d9ccff" fontSize="13">guide RNA</text>
        <path d="M280 182v23" stroke="#d8bd8f" />
        <rect x="245" y="292" width="70" height="38" rx="10" fill="rgba(224,169,91,0.12)" stroke="#e0a95b" />
        <text x="280" y="317" textAnchor="middle" fill="#ffe1a1" fontSize="13">Cas</text>
        <path d="M280 292v-35" stroke="#e0a95b" />
        <path d="M225 245h110" stroke="#8fd6b4" strokeWidth={4 + cut / 20} strokeLinecap="round" />
        {offPositions.map((position, index) =>
          index < offSites ? (
            <g key={position}>
              <circle cx={position} cy="245" r="7" fill="#e58b7c" />
              <path d={`M${position - 6} 239 l12 12M${position + 6} 239 l-12 12`} stroke="#e58b7c" strokeWidth="3" />
            </g>
          ) : null,
        )}
        <text x="280" y="370" textAnchor="middle" fill="#9db7b1" fontSize="14">
          specificity {specificity}/10 · cut {Math.round(cut)}% · model off-target sites {offSites}
        </text>
        <text x="280" y="394" textAnchor="middle" fill="#6f8a85" fontSize="12">
          Off-target pressure = (10 − specificity) / 10 × 100.
        </text>
      </svg>
    );
  }

  if (sim.kind === "cell") {
    const current = tick === 0 ? progress : tick % 101;
    const phase = current < 25 ? "Interphase" : current < 40 ? "Prophase" : current < 55 ? "Metaphase" : current < 80 ? "Anaphase" : "Telophase / Cytokinesis";
    const anaphase = current > 55 && current < 80;
    const telophase = current >= 80;
    return (
      <svg viewBox="0 0 560 420" role="img" aria-label="Simplified cell division stages">
        <rect width="560" height="420" fill="#06130f" />
        <text x="280" y="38" textAnchor="middle" fill="#9db7b1" fontSize="15">
          Cell division · simplified cycle
        </text>
        <circle cx="280" cy="210" r="145" fill="rgba(143,214,180,0.07)" stroke="#8fd6b4" strokeWidth="3" />
        {telophase ? (
          <>
            <circle cx="225" cy="210" r="62" fill="rgba(79,179,173,0.12)" stroke="#4fb3ad" />
            <circle cx="335" cy="210" r="62" fill="rgba(79,179,173,0.12)" stroke="#4fb3ad" />
          </>
        ) : (
          <circle cx="280" cy="210" r="105" fill="rgba(79,179,173,0.1)" stroke="#4fb3ad" />
        )}
        {Array.from({ length: 4 }, (_, index) => {
          let x = 260;
          let y = 210;
          if (current >= 25 && current < 40) {
            x = 195 + index * 35;
            y = 145 + (index % 2) * 45;
          } else if (current >= 40 && current < 55) {
            x = 195 + index * 40;
            y = 210;
          } else if (anaphase) {
            x = 195 + index * 40;
            y = index % 2 === 0 ? 120 : 300;
          } else if (telophase) {
            x = 190 + index * 35;
            y = index % 2 === 0 ? 115 : 305;
          }
          const separation = anaphase || telophase ? (index % 2 === 0 ? -42 : 42) : 0;
          return (
            <g key={index}>
              <line x1={x} y1={y} x2={x + 10} y2={y + separation} stroke="#e0a95b" strokeWidth="5" strokeLinecap="round" />
              <line x1={x + 10} y1={y} x2={x + 20} y2={y + separation} stroke="#d8bd8f" strokeWidth="4" strokeLinecap="round" />
            </g>
          );
        })}
        {current >= 40 && current < 80 && (
          <>
            <path d="M150 120v180M410 120v180" stroke="#8fd6b4" strokeWidth="2" strokeOpacity=".55" strokeDasharray="5 7" />
            <path d="M165 210h230" stroke="#e0a95b" strokeWidth="2" strokeOpacity=".45" strokeDasharray="4 6" />
          </>
        )}
        <text x="280" y="378" textAnchor="middle" fill="#9db7b1" fontSize="14">
          {phase} · {Math.round(current)}% · 4 chromosomes, sister chromatids simplified
        </text>
        <text x="280" y="400" textAnchor="middle" fill="#6f8a85" fontSize="12">
          Checkpoints, spindle forces, and tissue context are not modeled.
        </text>
      </svg>
    );
  }

  if (sim.kind === "telomere") {
    const length = Math.max(0, 100 - divisions * 0.9);
    const risk = Math.max(0, Math.min(100, 100 - length));
    const barWidth = 300 * (length / 100);
    return (
      <svg viewBox="0 0 560 420" role="img" aria-label="Telomere shortening across cell divisions">
        <rect width="560" height="420" fill="#06130f" />
        <text x="280" y="38" textAnchor="middle" fill="#9db7b1" fontSize="15">
          Telomere shortening · teaching model
        </text>
        {Array.from({ length: 3 }, (_, index) => {
          const y = 120 + index * 85;
          return (
            <g key={index}>
              <rect x="120" y={y} width="320" height="42" rx="21" fill="rgba(255,255,255,0.05)" stroke="#5b7773" />
              <rect x="120" y={y} width={barWidth} height="42" rx="21" fill="rgba(143,214,180,0.5)" />
              <rect x={120 + barWidth - 8} y={y - 5} width="16" height="52" rx="8" fill="rgba(229,139,124,0.7)" />
              <text x="112" y={y + 27} textAnchor="end" fill="#9db7b1" fontSize="12">chr {index + 1}</text>
            </g>
          );
        })}
        <text x="280" y="382" textAnchor="middle" fill="#9db7b1" fontSize="14">
          length {Math.round(length)}% · divisions {divisions} · simplified risk {Math.round(risk)}%
        </text>
        <text x="280" y="404" textAnchor="middle" fill="#6f8a85" fontSize="12">
          Length = max(0, 100 − 0.9 × divisions). The 0.9 factor is illustrative.
        </text>
      </svg>
    );
  }

  if (sim.kind === "protein") {
    const ribosome = 90 + ((tick === 0 ? 30 : tick % 100) / 100) * 400;
    const errorPressure = ((10 - fidelity) / 10) * 100;
    const errorCount = Math.round((10 - fidelity) * 8);
    return (
      <svg viewBox="0 0 560 420" role="img" aria-label="Protein synthesis with ribosome and error markers">
        <rect width="560" height="420" fill="#06130f" />
        <text x="280" y="38" textAnchor="middle" fill="#9db7b1" fontSize="15">
          Protein synthesis · simplified translation
        </text>
        <path d="M80 215h400" stroke="#8fd6b4" strokeWidth="5" strokeLinecap="round" />
        <text x="80" y="200" fill="#9db7b1" fontSize="12">mRNA</text>
        <circle cx={ribosome} cy="180" r="34" fill="rgba(143,214,180,0.14)" stroke="#8fd6b4" />
        <text x={ribosome} y="186" textAnchor="middle" fill="#b9ffdf" fontSize="12">ribosome</text>
        <path d={`M100 270H${Math.max(120, ribosome)}`} stroke="#e0a95b" strokeWidth="7" strokeLinecap="round" />
        {Array.from({ length: errorCount }, (_, index) => {
          const x = 130 + (index % 8) * 45;
          const y = 250 + Math.floor(index / 8) * 25;
          return <circle key={index} cx={x} cy={y} r="7" fill="#e58b7c" />;
        })}
        <text x="280" y="370" textAnchor="middle" fill="#9db7b1" fontSize="14">
          rate {rate}/10 · fidelity {fidelity}/10 · model errors {errorCount}
        </text>
        <text x="280" y="394" textAnchor="middle" fill="#6f8a85" fontSize="12">
          Model errors = (10 − fidelity) × 8. Folding and function are not modeled.
        </text>
      </svg>
    );
  }

  if (sim.kind === "stem") {
    const neural = 100 / (1 + Math.exp(-(signal - 50) / 12));
    const alternative = 100 - neural;
    return (
      <svg viewBox="0 0 560 420" role="img" aria-label="Stem cell differentiation toward two simplified lineages">
        <rect width="560" height="420" fill="#06130f" />
        <text x="280" y="38" textAnchor="middle" fill="#9db7b1" fontSize="15">
          Stem cell differentiation · simplified
        </text>
        <circle cx="135" cy="215" r="62" fill="rgba(79,179,173,0.12)" stroke="#4fb3ad" />
        <text x="135" y="220" textAnchor="middle" fill="#cfeeff" fontSize="14">stem</text>
        <path d="M197 215h250" stroke="#8fd6b4" strokeWidth="3" strokeDasharray="6 6" />
        <text x="320" y="205" textAnchor="middle" fill="#d9ccff" fontSize="13">signal {Math.round(signal)}%</text>
        <circle cx="410" cy="145" r="55" fill="rgba(143,214,180,0.1)" stroke="#8fd6b4" />
        <text x="410" y="150" textAnchor="middle" fill="#b9ffdf" fontSize="13">neural</text>
        <circle cx="410" cy="295" r="55" fill="rgba(216,189,143,0.1)" stroke="#d8bd8f" />
        <text x="410" y="300" textAnchor="middle" fill="#d9ccff" fontSize="13">mesenchymal</text>
        <rect x="330" y="340" width={Math.max(0, neural * 1.4)} height="16" rx="8" fill="rgba(143,214,180,0.65)" />
        <rect x="330" y="370" width={Math.max(0, alternative * 1.4)} height="16" rx="8" fill="rgba(216,189,143,0.55)" />
        <text x="280" y="405" textAnchor="middle" fill="#9db7b1" fontSize="14">
          neural {Math.round(neural)}% · mesenchymal {Math.round(alternative)}%
        </text>
        <text x="280" y="420" textAnchor="middle" fill="#6f8a85" fontSize="11">
          Sigmoid teaching model; real fate is multifactorial.
        </text>
      </svg>
    );
  }

  if (sim.kind === "repair") {
    const repairProgress = tick === 0 ? 0 : tick % 101;
    const effectiveRepair = Math.min(100, repair + repairProgress);
    const unrepaired = damage * (1 - effectiveRepair / 100);
    const risk = Math.min(100, unrepaired * 1.2);
    return (
      <svg viewBox="0 0 560 420" role="img" aria-label="DNA damage and repair model">
        <rect width="560" height="420" fill="#06130f" />
        <text x="280" y="38" textAnchor="middle" fill="#9db7b1" fontSize="15">
          DNA repair · simplified
        </text>
        <path d="M80 175h400" stroke="#8fd6b4" strokeWidth="6" strokeLinecap="round" />
        {Array.from({ length: Math.round(damage / 10) }, (_, index) => {
          const x = 130 + index * 45;
          return <circle key={index} cx={x} cy="175" r="8" fill="#e58b7c" />;
        })}
        <text x="110" y="135" fill="#9db7b1" fontSize="13">damage</text>
        <text x="110" y="285" fill="#9db7b1" fontSize="13">repair</text>
        <rect x="190" y="268" width={`${effectiveRepair}%`} height="24" rx="12" fill="rgba(143,214,180,0.65)" />
        <rect x="190" y="310" width={`${Math.max(0, unrepaired)}%`} height="24" rx="12" fill="rgba(229,139,124,0.7)" />
        <text x="280" y="378" textAnchor="middle" fill="#9db7b1" fontSize="14">
          damage {damage}% · repair {Math.round(effectiveRepair)}% · unrepaired {Math.round(unrepaired)} · risk {Math.round(risk)}%
        </text>
        <text x="280" y="402" textAnchor="middle" fill="#6f8a85" fontSize="12">
          Unrepaired = damage × (1 − repair/100); risk = min(100, unrepaired × 1.2).
        </text>
      </svg>
    );
  }

  const unmanaged = stress * (1 - repair / 100);
  const senescenceRisk = Math.min(100, unmanaged * 1.5);
  const inflammation = Math.min(100, stress * 0.8);
  return (
    <svg viewBox="0 0 560 420" role="img" aria-label="Cellular stress, maintenance, and senescence model">
      <rect width="560" height="420" fill="#06130f" />
      <text x="280" y="38" textAnchor="middle" fill="#9db7b1" fontSize="15">
        Cellular aging · simplified
      </text>
      <circle cx="280" cy="205" r="125" fill="rgba(216,189,143,0.08)" stroke="#d8bd8f" strokeWidth="3" />
      <text x="280" y="210" textAnchor="middle" fill="#d9ccff" fontSize="15">cell</text>
      {Array.from({ length: Math.round(stress / 10) }, (_, index) => {
        const x = 175 + (index % 5) * 45;
        const y = 125 + Math.floor(index / 5) * 55;
        return <circle key={index} cx={x} cy={y} r="7" fill="#e58b7c" />;
      })}
      <text x="110" y="330" fill="#9db7b1" fontSize="13">maintenance</text>
      <rect x="220" y="312" width={`${repair}%`} height="22" rx="11" fill="rgba(143,214,180,0.6)" />
      <text x="110" y="375" fill="#9db7b1" fontSize="13">senescence risk</text>
      <rect x="220" y="357" width={`${senescenceRisk}%`} height="22" rx="11" fill="rgba(229,139,124,0.7)" />
      <text x="280" y="405" textAnchor="middle" fill="#9db7b1" fontSize="14">
        stress {stress}% · maintenance {repair}% · unmanaged {Math.round(unmanaged)} · risk {Math.round(senescenceRisk)}% · inflammation {Math.round(inflammation)}%
      </text>
      <text x="280" y="424" textAnchor="middle" fill="#6f8a85" fontSize="11">
        Unmanaged stress = stress × (1 − maintenance/100); risk = min(100, unmanaged × 1.5).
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
  const [playing, setPlaying] = useState(false);
  const [tick, setTick] = useState(0);

  const playable = sim.kind === "dna" || sim.kind === "cell" || sim.kind === "protein" || sim.kind === "repair";
  const rate = values.rate ?? 5;

  useEffect(() => {
    if (!playing) return;
    const delay = sim.kind === "dna" || sim.kind === "protein" ? Math.max(45, 150 - rate * 10) : 80;
    const id = window.setInterval(() => setTick((current) => current + 1), delay);
    return () => window.clearInterval(id);
  }, [playing, sim.kind, rate]);

  useEffect(() => {
    if (playing && (sim.kind === "cell" || sim.kind === "repair") && tick >= 100) {
      setPlaying(false);
    }
  }, [playing, sim.kind, tick]);

  const update = (id: string, value: number) => {
    setValues((current) => ({ ...current, [id]: value }));
    if (sim.kind === "cell" && id === "progress") {
      setTick(value);
      setPlaying(false);
    }
  };

  const reset = () => {
    setValues(initial);
    setTick(0);
    setPlaying(false);
  };

  const currentProgress = sim.kind === "cell" ? (tick === 0 ? values.progress ?? 25 : tick % 101) : values.progress ?? 25;
  const repairProgress = sim.kind === "repair" ? (tick === 0 ? 0 : tick % 101) : 0;
  const effectiveRepair = Math.min(100, (values.repair ?? 70) + repairProgress);
  const unrepaired = (values.damage ?? 30) * (1 - effectiveRepair / 100);
  const repairRisk = Math.min(100, unrepaired * 1.2);
  const unmanaged = (values.stress ?? 45) * (1 - (values.repair ?? 70) / 100);
  const senescenceRisk = Math.min(100, unmanaged * 1.5);
  const inflammation = Math.min(100, (values.stress ?? 45) * 0.8);

  const readouts = useMemo(() => {
    switch (sim.kind) {
      case "dna": {
        const errorPressure = ((10 - (values.fidelity ?? 8)) / 10) * 100;
        return [
          { label: "Replication rate", value: `${values.rate ?? 5}/10` },
          { label: "Fidelity", value: `${values.fidelity ?? 8}/10` },
          { label: "Error pressure", value: `${Math.round(errorPressure)}%` },
          { label: "Fork position", value: `${tick === 0 ? 25 : tick % 100}%` },
        ];
      }
      case "crispr": {
        const offPressure = ((10 - (values.specificity ?? 8)) / 10) * 100;
        return [
          { label: "Specificity", value: `${values.specificity ?? 8}/10` },
          { label: "Cut efficiency", value: `${values.cutEfficiency ?? 7}/10` },
          { label: "Off-target pressure", value: `${Math.round(offPressure)}%` },
          { label: "Model off-target sites", value: String(Math.round((offPressure / 100) * 8)) },
        ];
      }
      case "cell":
        return [
          { label: "Cycle progress", value: `${Math.round(currentProgress)}%` },
          { label: "Phase", value: currentProgress < 25 ? "Interphase" : currentProgress < 40 ? "Prophase" : currentProgress < 55 ? "Metaphase" : currentProgress < 80 ? "Anaphase" : "Telophase / Cytokinesis" },
          { label: "Chromosomes", value: "4, sister chromatids simplified" },
          { label: "Checkpoints", value: "Not modeled" },
        ];
      case "telomere": {
        const length = Math.max(0, 100 - (values.divisions ?? 20) * 0.9);
        return [
          { label: "Telomere length", value: `${Math.round(length)}%` },
          { label: "Divisions", value: String(values.divisions ?? 20) },
          { label: "Simplified risk", value: `${Math.round(Math.max(0, 100 - length))}%` },
          { label: "Telomerase", value: "Not modeled" },
        ];
      }
      case "protein": {
        const errorCount = Math.round((10 - (values.fidelity ?? 9)) * 8);
        return [
          { label: "Synthesis rate", value: `${values.rate ?? 6}/10` },
          { label: "Translation fidelity", value: `${values.fidelity ?? 9}/10` },
          { label: "Model errors", value: String(errorCount) },
          { label: "Ribosome position", value: `${tick === 0 ? 30 : tick % 100}%` },
        ];
      }
      case "stem": {
        const neural = 100 / (1 + Math.exp(-((values.signal ?? 40) - 50) / 12));
        return [
          { label: "Differentiation signal", value: `${Math.round(values.signal ?? 40)}%` },
          { label: "Neural probability", value: `${Math.round(neural)}%` },
          { label: "Mesenchymal probability", value: `${Math.round(100 - neural)}%` },
          { label: "Model status", value: "Sigmoid teaching model" },
        ];
      }
      case "repair":
        return [
          { label: "Damage load", value: `${values.damage ?? 30}%` },
          { label: "Repair capacity", value: `${Math.round(effectiveRepair)}%` },
          { label: "Unrepaired load", value: `${Math.round(unrepaired)}` },
          { label: "Mutation risk", value: `${Math.round(repairRisk)}%` },
        ];
      case "aging":
        return [
          { label: "Cellular stress", value: `${values.stress ?? 45}%` },
          { label: "Maintenance", value: `${values.repair ?? 70}%` },
          { label: "Unmanaged stress", value: `${Math.round(unmanaged)}` },
          { label: "Senescence risk", value: `${Math.round(senescenceRisk)}%` },
          { label: "Inflammation readout", value: `${Math.round(inflammation)}%` },
        ];
      default:
        return [{ label: "Readout", value: "—" }];
    }
  }, [sim.kind, values, tick, currentProgress, effectiveRepair, unrepaired, repairRisk, unmanaged, senescenceRisk, inflammation]);

  const formula =
    sim.kind === "dna"
      ? "Error pressure = (10 − fidelity) / 10 × 100. Red marks are a teaching error count."
      : sim.kind === "crispr"
        ? "Off-target pressure = (10 − specificity) / 10 × 100; model sites = pressure / 100 × 8."
        : sim.kind === "cell"
          ? "Teaching stages: 0–25 interphase, 25–40 prophase, 40–55 metaphase, 55–80 anaphase, 80–100 telophase/cytokinesis."
          : sim.kind === "telomere"
            ? "Length = max(0, 100 − 0.9 × divisions); risk = 100 − length. Constants are illustrative."
            : sim.kind === "protein"
              ? "Model errors = (10 − fidelity) × 8. Ribosome position is a teaching animation."
              : sim.kind === "stem"
                ? "Neural P = 100 / (1 + exp(−(signal − 50) / 12)). This is a sigmoid teaching model."
                : sim.kind === "repair"
                  ? "Unrepaired = damage × (1 − repair/100); risk = min(100, unrepaired × 1.2)."
                  : "Unmanaged stress = stress × (1 − maintenance/100); senescence risk = min(100, unmanaged × 1.5).";

  return (
    <section className="sim-shell">
      <div className="sim-stage">
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="sim-canvas">
            <Diagram sim={sim} values={values} tick={tick} />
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

            <div className="flex flex-wrap gap-2">
              {playable && <PlayButton playing={playing} onToggle={() => setPlaying((value) => !value)} label="model" />}
              <button type="button" className="btn btn-ghost" onClick={reset}>
                Reset model
              </button>
            </div>

            <div className="readout-grid">
              {readouts.map((readout) => (
                <div className="readout" key={readout.label}>
                  <span>{readout.label}</span>
                  <strong>{readout.value}</strong>
                </div>
              ))}
            </div>

            <Formula>{formula}</Formula>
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