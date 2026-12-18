import type { Phase3TrialBatch } from "@/content/types";
import trialsData from "@/data/phase3_trials.json";

const batch = trialsData as Phase3TrialBatch;

function date(value: string | undefined) {
  if (!value) return "Unknown date";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(parsed);
}

export function TrialSnapshot() {
  if (batch.studies.length === 0) {
    return (
      <div className="disclaimer-box">
        <strong>No registry snapshot yet</strong>
        <p className="mt-1 text-sm">Run <code>python3 scripts/research_pipeline.py</code> to fetch a ClinicalTrials.gov snapshot.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="eyebrow">Registry snapshot</p>
          <h2 className="mt-1 text-2xl">ClinicalTrials.gov records prepared for review</h2>
        </div>
        <p className="text-xs text-[#b9c6bc]">{batch.count} records · generated {date(batch.generated_at)}</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 mt-3">
        {batch.studies.map((study) => (
          <article key={study.nctId} className="card p-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-cyan-400/10 px-2 py-1 text-cyan">{study.status || "Unknown status"}</span>
              {study.phase && <span className="rounded-full bg-white/5 px-2 py-1 text-[#b9c6bc]">{study.phase}</span>}
            </div>
            <h3 className="mt-2 text-base font-semibold">{study.title}</h3>
            <p className="mt-1 text-xs text-[#b9c6bc]">{study.nctId} · {study.conditions.slice(0, 2).join(" / ") || "Registry record"}</p>
            <p className="mt-2 text-xs leading-5 text-[#dce5dd]">{study.note}</p>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <a className="text-cyan" href={study.url} target="_blank" rel="noreferrer">Open record ↗</a>
              {study.enrollment !== null && <span className="text-[#b9c6bc]">Enrollment: {study.enrollment}</span>}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-2 text-xs text-[#8fa196]">
        Snapshot date: {date(batch.studies[0]?.snapshotDate)}. Registry data changes; verify with the official record before acting.
      </p>
    </div>
  );
}