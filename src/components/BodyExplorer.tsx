"use client";

import { useState } from "react";
import type { AnatomySystem } from "@/content/types";

export function BodyExplorer({ systems }: { systems: AnatomySystem[] }) {
  const [selectedSlug, setSelectedSlug] = useState(systems[0]?.slug ?? "");
  const selected = systems.find((system) => system.slug === selectedSlug) ?? systems[0];

  return (
    <div className="body-layout">
      <div className="panel body-figure">
        <svg viewBox="0 0 360 560" role="group" aria-label="Schematic human body">
          <rect width="360" height="560" rx="24" fill="#06130f" />
          <circle cx="180" cy="92" r="48" fill="rgba(79,179,173,0.12)" stroke="#4fb3ad" />
          <path
            d="M118 150c-35 10-55 50-55 110 0 90 35 170 90 210 8 6 18 6 26 0 55-40 90-120 90-210 0-60-20-100-55-110-30-9-66-9-96 0Z"
            fill="rgba(143,214,180,0.08)"
            stroke="#8fd6b4"
            strokeWidth="2"
          />
          <path d="M180 145v290M135 240c-30 10-45 40-45 85M225 240c30 10 45 40 45 85M150 440c-15 30-15 70 0 100M210 440c15 30 15 70 0 100"
            stroke="#4fb3ad" strokeOpacity=".35" strokeWidth="2" fill="none"
          />
          <text x="180" y="535" textAnchor="middle" fill="#9db7b1" fontSize="12">
            schematic · not to scale
          </text>
        </svg>
        <div className="mt-3">
          <p className="tiny uppercase tracking-[0.14em] text-emerald">Systems</p>
          <div className="system-list mt-2">
            {systems.map((system) => (
              <button
                key={system.slug}
                type="button"
                className="filter-btn"
                aria-pressed={selected?.slug === system.slug}
                onClick={() => setSelectedSlug(system.slug)}
              >
                {system.shortName}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="panel p-5">
        <p className="eyebrow">Anatomy explorer</p>
        <h2 className="mt-1 text-2xl">{selected?.name}</h2>
        <p className="mt-2 text-[#cbd9d5]">{selected?.description}</p>
        <p className="mt-3 text-sm text-[#cbd9d5]">{selected?.overview}</p>

        <h3 className="mt-5 text-lg">Structures to know</h3>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {selected?.organs.map((organ) => (
            <div key={organ.name} className="rapid">
              <strong>{organ.name}</strong>
              <p className="text-sm">{organ.note}</p>
            </div>
          ))}
        </div>

        <div className="disclaimer-box mt-4 text-sm">
          <strong>Educational use only</strong>
          <p className="mt-1">{selected?.educatorNote}</p>
        </div>
      </div>
    </div>
  );
}