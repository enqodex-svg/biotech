import type { ReactNode } from "react";

function Label({ x, y, children, anchor = "middle" }: { x: string | number; y: string | number; children: ReactNode; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill="#dbe7e2" fontSize="13" fontFamily="system-ui, sans-serif">
      {children}
    </text>
  );
}

function Small({ x, y, children }: { x: string | number; y: string | number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" fill="#8fb0aa" fontSize="10" fontFamily="system-ui, sans-serif">
      {children}
    </text>
  );
}

export function LessonDiagram({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 640 360" role="img" aria-label="Scientific diagram">
      <rect width="640" height="360" fill="#06130f" />
      <circle cx="320" cy="180" r="145" fill="none" stroke="rgba(79,179,173,0.16)" />

      {kind === "cell" && (
        <>
          <circle cx="320" cy="180" r="118" fill="rgba(143,214,180,0.08)" stroke="#8fd6b4" strokeWidth="2" />
          <circle cx="320" cy="180" r="58" fill="rgba(79,179,173,0.1)" stroke="#4fb3ad" strokeWidth="2" />
          <ellipse cx="250" cy="235" rx="55" ry="34" fill="rgba(216,189,143,0.12)" stroke="#d8bd8f" />
          <ellipse cx="410" cy="130" rx="42" ry="28" fill="rgba(143,214,180,0.1)" stroke="#8fd6b4" />
          <path d="M220 130h60M220 150h40M250 130v50" stroke="#4fb3ad" strokeOpacity=".5" />
          <Label x="320" y="305">Generalized animal cell</Label>
          <Small x="320" y="255">nucleus</Small>
          <Small x="250" y="235">mitochondria</Small>
          <Small x="410" y="130">ER</Small>
          <Small x="150" y="180">membrane</Small>
        </>
      )}

      {kind === "dna" && (
        <>
          <path d="M140 60c80 80 80 220 0 300M500 60c-80 80-80 220 0 300" fill="none" stroke="#4fb3ad" strokeWidth="5" strokeLinecap="round" />
          <path d="M170 80l300 200M170 280l300-200" stroke="#8fd6b4" strokeWidth="2" strokeOpacity=".6" />
          <rect x="250" y="140" width="140" height="50" rx="10" fill="rgba(216,189,143,0.12)" stroke="#d8bd8f" />
          <Label x="320" y="172">Gene / DNA</Label>
          <Label x="120" y="330">Template</Label>
          <Label x="520" y="330">Copy</Label>
          <Small x="320" y="60">Transcription → RNA</Small>
          <Small x="320" y="310">Translation → protein</Small>
        </>
      )}

      {kind === "crispr" && (
        <>
          <rect x="120" y="120" width="400" height="80" rx="12" fill="rgba(79,179,173,0.08)" stroke="#4fb3ad" />
          <path d="M160 160h120M280 160h120M400 160h80" stroke="#8fd6b4" strokeWidth="4" />
          <rect x="250" y="70" width="140" height="42" rx="10" fill="rgba(216,189,143,0.14)" stroke="#d8bd8f" />
          <Label x="320" y="100">Guide RNA</Label>
          <path d="M320 112v35" stroke="#d8bd8f" />
          <rect x="270" y="220" width="100" height="45" rx="10" fill="rgba(224,169,91,0.12)" stroke="#e0a95b" />
          <Label x="320" y="250">Cas nuclease</Label>
          <path d="M320 220v-25" stroke="#e0a95b" />
          <path d="M120 275h400" stroke="#e58b7c" strokeDasharray="6 6" />
          <Label x="320" y="315">Target site → repair</Label>
          <Small x="150" y="330">disrupt or edit</Small>
          <Small x="490" y="330">off-target checks</Small>
        </>
      )}

      {kind === "epigenetics" && (
        <>
          <rect x="110" y="100" width="420" height="170" rx="24" fill="rgba(143,214,180,0.08)" stroke="#8fd6b4" />
          <path d="M150 150h340M150 190h340M150 230h340" stroke="#4fb3ad" strokeOpacity=".4" />
          <circle cx="230" cy="180" r="14" fill="rgba(224,169,91,0.2)" stroke="#e0a95b" />
          <circle cx="390" cy="210" r="14" fill="rgba(224,169,91,0.2)" stroke="#e0a95b" />
          <Label x="320" y="300">Chromatin / epigenetic marks</Label>
          <Small x="230" y="225">methylation</Small>
          <Small x="390" y="255">histone mark</Small>
          <path d="M320 285v-25" stroke="#d8bd8f" />
          <rect x="260" y="220" width="120" height="38" rx="10" fill="rgba(216,189,143,0.12)" stroke="#d8bd8f" />
          <Label x="320" y="245">Gene activity</Label>
        </>
      )}

      {kind === "stem" && (
        <>
          <circle cx="160" cy="180" r="55" fill="rgba(79,179,173,0.12)" stroke="#4fb3ad" />
          <Label x="160" y="185">Stem</Label>
          <path d="M225 180h80M305 180h50" stroke="#8fd6b4" />
          <circle cx="390" cy="120" r="42" fill="rgba(143,214,180,0.1)" stroke="#8fd6b4" />
          <circle cx="390" cy="240" r="42" fill="rgba(216,189,143,0.1)" stroke="#d8bd8f" />
          <Label x="390" y="125">Specialized</Label>
          <Label x="390" y="245">Specialized</Label>
          <Label x="160" y="270">Self-renew</Label>
          <Small x="320" y="320">Potency depends on cell type and context</Small>
        </>
      )}

      {kind === "regenerative" && (
        <>
          <rect x="90" y="120" width="130" height="110" rx="14" fill="rgba(229,139,124,0.1)" stroke="#e58b7c" />
          <Label x="155" y="180">Damage</Label>
          <path d="M240 175h80M320 175h80" stroke="#e0a95b" />
          <rect x="400" y="120" width="140" height="110" rx="14" fill="rgba(224,169,91,0.1)" stroke="#e0a95b" />
          <Label x="470" y="180">Repair / rebuild</Label>
          <path d="M540 175h50" stroke="#8fd6b4" />
          <rect x="590" y="130" width="90" height="90" rx="14" fill="rgba(143,214,180,0.1)" stroke="#8fd6b4" />
          <Label x="635" y="180">Restored</Label>
          <Small x="320" y="315">Cells, scaffolds, signals, and vasculature are all part of the picture</Small>
        </>
      )}

      {kind === "synthetic" && (
        <>
          <rect x="100" y="120" width="120" height="70" rx="12" fill="rgba(79,179,173,0.1)" stroke="#4fb3ad" />
          <Label x="160" y="160">Input / sensor</Label>
          <path d="M220 155h80M300 155h80M380 155h80" stroke="#8fd6b4" />
          <rect x="460" y="110" width="120" height="90" rx="12" fill="rgba(216,189,143,0.12)" stroke="#d8bd8f" />
          <Label x="520" y="150">Circuit</Label>
          <Label x="520" y="180">response</Label>
          <path d="M320 220v45M460 220v45" stroke="#e0a95b" />
          <rect x="250" y="265" width="220" height="50" rx="12" fill="rgba(224,169,91,0.08)" stroke="#e0a95b" />
          <Label x="360" y="295">Test / contain / monitor</Label>
          <Small x="320" y="335">Biological systems are noisy and adaptive</Small>
        </>
      )}

      {kind === "brain" && (
        <>
          <path d="M180 120c40-40 120-40 160 0s40 80 0 120-120 40-160 0-40-80 0-120Z" fill="rgba(216,189,143,0.1)" stroke="#d8bd8f" />
          <path d="M230 180h80M310 180h60" stroke="#4fb3ad" strokeWidth="6" strokeLinecap="round" />
          <circle cx="390" cy="180" r="26" fill="rgba(143,214,180,0.12)" stroke="#8fd6b4" />
          <Label x="320" y="185">synapse</Label>
          <Small x="320" y="240">Neuron → synapse → target</Small>
          <Small x="320" y="320">Plasticity changes connections with experience</Small>
        </>
      )}

      {kind === "immune" && (
        <>
          <circle cx="180" cy="180" r="55" fill="rgba(229,139,124,0.1)" stroke="#e58b7c" />
          <Label x="180" y="185">Antigen</Label>
          <path d="M245 180h80M325 180h80" stroke="#8fd6b4" />
          <circle cx="430" cy="130" r="40" fill="rgba(79,179,173,0.1)" stroke="#4fb3ad" />
          <circle cx="430" cy="230" r="40" fill="rgba(143,214,180,0.1)" stroke="#8fd6b4" />
          <Label x="430" y="135">B cell</Label>
          <Label x="430" y="235">T cell</Label>
          <Small x="320" y="315">Innate response is fast and broad; adaptive response is specific and can remember</Small>
        </>
      )}

      {kind === "bioinfo" && (
        <>
          <rect x="70" y="130" width="100" height="80" rx="12" fill="rgba(79,179,173,0.1)" stroke="#4fb3ad" />
          <Label x="120" y="175">Data</Label>
          <path d="M170 170h80M250 170h80M330 170h80" stroke="#8fd6b4" />
          <rect x="410" y="120" width="130" height="100" rx="12" fill="rgba(216,189,143,0.12)" stroke="#d8bd8f" />
          <Label x="475" y="170">Model / AI</Label>
          <path d="M540 170h60" stroke="#e0a95b" />
          <rect x="600" y="130" width="90" height="80" rx="12" fill="rgba(143,214,180,0.1)" stroke="#8fd6b4" />
          <Label x="645" y="175">Insight</Label>
          <path d="M645 210v45" stroke="#e58b7c" />
          <rect x="560" y="260" width="220" height="50" rx="12" fill="rgba(224,169,91,0.08)" stroke="#e0a95b" />
          <Label x="670" y="290">Validate biologically / clinically</Label>
          <Small x="320" y="335">Predictions are hypotheses until tested</Small>
        </>
      )}

      {kind === "aging" && (
        <>
          <circle cx="200" cy="150" r="55" fill="rgba(79,179,173,0.1)" stroke="#4fb3ad" />
          <Label x="200" y="155">DNA damage</Label>
          <circle cx="440" cy="150" r="55" fill="rgba(224,169,91,0.1)" stroke="#e0a95b" />
          <Label x="440" y="155">Mitochondria</Label>
          <circle cx="320" cy="260" r="55" fill="rgba(216,189,143,0.1)" stroke="#d8bd8f" />
          <Label x="320" y="265">Senescence</Label>
          <path d="M250 180l45 55M410 180l-45 55M320 205v-75M320 205v35" stroke="#8fd6b4" strokeOpacity=".6" />
          <Small x="320" y="330">Hallmarks interact; aging is multifactorial</Small>
        </>
      )}
    </svg>
  );
}