import type { Metadata } from "next";
import { TrialTracker } from "@/components/TrialTracker";

export const metadata: Metadata = {
  title: "Clinical trial tracker",
  description: "A local, browser-based study tracker for organizing research records and notes.",
};

export default function TrialsPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Clinical trial tracker</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Keep your own study notes</h1>
        <p className="lead mt-4">
          Add studies or trials you are researching, assign a status, and keep a note. Records are
          stored locally in your browser and are never sent to this site.
        </p>
        <div className="disclaimer-box">
          <strong>Not a registry and not medical advice</strong>
          <p className="mt-1 text-sm">
            This tool is a personal note-taking aid. Verify trial details with the official registry
            (for example ClinicalTrials.gov) and discuss participation with a qualified clinical
            team. Listing or adding a record does not mean a study is available, appropriate, or
            proven.
          </p>
        </div>
        <div className="mt-6">
          <TrialTracker />
        </div>
        <div className="mt-6">
          <a
            className="text-link"
            href="https://clinicaltrials.gov/"
            target="_blank"
            rel="noreferrer"
          >
            Open ClinicalTrials.gov <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}