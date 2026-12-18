"use client";

import { useMemo, useState } from "react";
import { research } from "@/content";
import { EvidenceBadge } from "./EvidenceBadge";

const EVIDENCE_LEVELS = ["established", "preclinical", "human", "uncertain", "speculative"];

function evidenceLabel(level: string) {
  return (
    {
      established: "Established science",
      preclinical: "Preclinical / animal",
      human: "Human research",
      uncertain: "Early / uncertain",
      speculative: "Speculative / vision",
    }[level] ?? level
  );
}

function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

export function ResearchTools() {
  const [query, setQuery] = useState("");
  const [evidence, setEvidence] = useState("All");
  const [topic, setTopic] = useState("All");
  const [selectedSlug, setSelectedSlug] = useState(research[0]?.slug ?? "");
  const [status, setStatus] = useState("");

  const topics = useMemo(
    () => Array.from(new Set(research.map((item) => item.topic))).sort(),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return research.filter((item) => {
      const matchesQuery =
        !q ||
        `${item.title} ${item.topic} ${item.summary} ${item.whatKnown} ${item.whatUncertain} ${item.watchFor}`
          .toLowerCase()
          .includes(q);
      const matchesEvidence = evidence === "All" || item.evidence === evidence;
      const matchesTopic = topic === "All" || item.topic === topic;
      return matchesQuery && matchesEvidence && matchesTopic;
    });
  }, [evidence, query, topic]);

  const selected =
    filtered.find((item) => item.slug === selectedSlug) ??
    filtered[0] ??
    research[0];

  const citation = selected
    ? `${selected.title}. ${selected.topic}. Evidence: ${evidenceLabel(selected.evidence)}. Sources: ${selected.sources.join("; ")}`
    : "";

  async function copyCitation() {
    if (!selected) return;
    setStatus("");
    try {
      await navigator.clipboard.writeText(citation);
      setStatus("Citation copied. Verify publication metadata before using it in a manuscript.");
    } catch {
      setStatus("Clipboard access was blocked. Select the citation text and copy it manually.");
    }
  }

  function downloadCsv() {
    const headers = ["Title", "Topic", "Evidence", "What is known", "What is uncertain", "Watch for", "Sources"];
    const rows = filtered.map((item) => [
      item.title,
      item.topic,
      evidenceLabel(item.evidence),
      item.whatKnown,
      item.whatUncertain,
      item.watchFor,
      item.sources.join(" | "),
    ]);
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "enqodex-research-evidence.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setStatus(`Exported ${filtered.length} research record${filtered.length === 1 ? "" : "s"} to CSV.`);
  }

  return (
    <div>
      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end">
        <label className="control">
          <span>Search research records</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try senescence, telomere, reprogramming…"
            className="input"
          />
        </label>
        <label className="control">
          <span>Evidence level</span>
          <select value={evidence} onChange={(event) => setEvidence(event.target.value)} className="select">
            <option>All</option>
            {EVIDENCE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {evidenceLabel(level)}
              </option>
            ))}
          </select>
        </label>
        <label className="control">
          <span>Topic</span>
          <select value={topic} onChange={(event) => setTopic(event.target.value)} className="select">
            <option>All</option>
            {topics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="btn btn-ghost" onClick={() => { setQuery(""); setEvidence("All"); setTopic("All"); }}>
          Clear filters
        </button>
      </div>

      <p className="tiny muted mt-3">
        {filtered.length} record{filtered.length === 1 ? "" : "s"} shown. Use the table to compare
        evidence, then copy a draft citation or export the filtered set.
      </p>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/15 text-xs uppercase tracking-[0.12em] text-[#8fa6a1]">
              <th className="px-3 py-2">Record</th>
              <th className="px-3 py-2">Topic</th>
              <th className="px-3 py-2">Evidence</th>
              <th className="px-3 py-2">Known</th>
              <th className="px-3 py-2">Uncertain</th>
              <th className="px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr
                key={item.slug}
                className={`border-b border-white/10 align-top ${selected?.slug === item.slug ? "bg-emerald/5" : ""}`}
              >
                <td className="px-3 py-3">
                  <button
                    type="button"
                    className="text-left font-semibold text-cyan hover:text-emerald"
                    onClick={() => setSelectedSlug(item.slug)}
                  >
                    {item.title}
                  </button>
                </td>
                <td className="px-3 py-3 text-[#b9c7c1]">{item.topic}</td>
                <td className="px-3 py-3"><EvidenceBadge level={item.evidence} /></td>
                <td className="px-3 py-3 text-[#d3ddd5]">{item.whatKnown}</td>
                <td className="px-3 py-3 text-[#d3ddd5]">{item.whatUncertain}</td>
                <td className="px-3 py-3">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setSelectedSlug(item.slug)}
                  >
                    {selected?.slug === item.slug ? "Selected" : "Compare"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="mt-4 text-sm text-[#d3ddd5]">No records match those filters.</p>}
      </div>

      {selected && (
        <div className="mt-5 grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-muted">{selected.topic}</span>
              <EvidenceBadge level={selected.evidence} />
            </div>
            <h2 className="mt-2 text-xl">{selected.title}</h2>
            <p className="mt-2 text-sm text-[#d3ddd5]">{selected.summary}</p>
            <div className="mt-3 grid gap-2 text-sm">
              <p><span className="text-emerald">Known:</span> {selected.whatKnown}</p>
              <p><span className="text-amber">Uncertain:</span> {selected.whatUncertain}</p>
              <p><span className="text-cyan">Watch for:</span> {selected.watchFor}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn btn-primary" onClick={copyCitation}>
                Copy citation draft
              </button>
              <button type="button" className="btn btn-ghost" onClick={downloadCsv}>
                Export CSV
              </button>
            </div>
            {status && <p className="tiny mt-2 text-[#b9c7c1]">{status}</p>}
            <div className="mt-3 rounded border border-white/10 bg-black/20 p-3">
              <p className="tiny uppercase tracking-[0.12em] text-emerald">Citation draft</p>
              <p className="mt-1 break-words text-xs text-[#d3ddd5]">{citation}</p>
            </div>
            <p className="tiny mt-2 text-[#8fa6a1]">
              Citation draft: verify title, source, publication type, and DOI/PMID before formal
              use. This tool does not invent metadata.
            </p>
          </div>

          <div className="rapid">
            <strong>Evidence checklist</strong>
            <ul className="mt-2 space-y-1 text-sm">
              <li>{selected.sources.length > 0 ? "✓" : "○"} Source list present</li>
              <li>{selected.whatUncertain.trim() ? "✓" : "○"} Uncertainty stated</li>
              <li>{selected.watchFor.trim() ? "✓" : "○"} Watch-for note present</li>
              <li>{selected.evidence ? "✓" : "○"} Evidence label present</li>
            </ul>
            <p className="tiny mt-2 text-[#8fa6a1]">
              This checks that the record has the required fields; it is not a claim that the
              science is proven or that a treatment is safe.
            </p>
          </div>
        </div>
      )}

      <div className="disclaimer-box mt-4">
        <strong>Research tool, not a clinical recommendation</strong>
        <p className="mt-1 text-sm">
          These records summarize published and preprint material with uncertainty labels. They do
          not recommend a therapy, dose, or personal medical decision. Check the linked sources
          and consult a clinician for health questions.
        </p>
      </div>
    </div>
  );
}