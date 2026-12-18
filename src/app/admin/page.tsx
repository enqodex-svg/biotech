import type { Metadata } from "next";
import Link from "next/link";
import { anatomySystems, history, institutions, learningPaths, lessons, research, scientists, simulations, terms } from "@/content";

export const metadata: Metadata = {
  title: "Admin overview",
  description: "Content inventory and platform status for the biotech and longevity educational site.",
};

export default function AdminPage() {
  const counts = [
    ["Lessons", lessons.length],
    ["Encyclopedia terms", terms.length],
    ["Research notes", research.length],
    ["Scientist profiles", scientists.length],
    ["Simulations", simulations.length],
    ["Anatomy systems", anatomySystems.length],
    ["Learning paths", learningPaths.length],
    ["History entries", history.length],
    ["Institutions", institutions.length],
  ];

  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Admin overview</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Content inventory</h1>
        <p className="lead mt-4">
          A static overview of the content currently available in the build. This is not a
          secure administration console and does not accept edits or sensitive data.
        </p>
        <div className="stats-grid">
          {counts.map(([label, value]) => (
            <div className="stat" key={label}>
              <strong>{value}</strong>
              <span className="muted">{label}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="rapid"><strong>Build</strong><p className="text-sm">Static Next.js export; content generated from JSON/TS data.</p></div>
          <div className="rapid"><strong>Editorial model</strong><p className="text-sm">Evidence labels; preprints are not peer-reviewed; no proven human immortality claims.</p></div>
          <div className="rapid"><strong>Privacy</strong><p className="text-sm">Trial records are stored locally in the browser; no accounts or server-side profiles.</p></div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="btn btn-ghost" href="/platform/">Platform overview</Link>
          <Link className="btn btn-ghost" href="/medical-disclaimer/">Medical disclaimer</Link>
        </div>
      </div>
    </section>
  );
}