import type { Metadata } from "next";
import Link from "next/link";
import type { Phase3Batch, Phase3Candidate, Phase3TrialBatch } from "@/content/types";
import candidatesData from "@/data/phase3_candidates.json";
import queueData from "@/data/phase3_review_queue.json";
import approvedData from "@/data/phase3_approved.json";
import trialsData from "@/data/phase3_trials.json";

export const metadata: Metadata = {
  title: "Research operations",
  description: "Phase 3 research pipeline, editorial review queue, trial snapshot, and publication workflow.",
};

const candidates = candidatesData as Phase3Batch;
const queue = queueData as Phase3Batch;
const approved = approvedData as Phase3Batch;
const trials = trialsData as Phase3TrialBatch;

function date(value: string | undefined) {
  if (!value) return "Unknown date";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(parsed);
}

function sourceTypeLabel(item: Phase3Candidate) {
  if (item.source_type === "preprint") return "Preprint";
  if (item.peer_review_status === "not_peer_reviewed") return "Preprint";
  return "Journal article";
}

export default function ResearchOpsPage() {
  const pending = queue.items.filter((item) => item.review_status === "pending").slice(0, 4);
  const errors = [...(candidates.errors ?? []), ...(trials.errors ?? [])];
  const preserved = Boolean(candidates.preserved_from_previous_run);

  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Phase 3 · Research operations</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Prepare the research. Never publish unreviewed claims.</h1>
        <p className="lead mt-4">
          The pipeline pulls structured records from Europe PMC and ClinicalTrials.gov, normalizes and
          deduplicates them, extracts an evidence-safe summary where an abstract exists, and places
          everything in a human review queue. Only approved records enter the public digest.
        </p>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 mt-6">
          <div className="rapid"><strong>Pipeline run</strong><p className="text-sm">{date(candidates.generated_at)} · {candidates.run_id || "manual run"}</p></div>
          <div className="rapid"><strong>Candidates prepared</strong><p className="text-sm">{candidates.count}</p></div>
          <div className="rapid"><strong>Pending review</strong><p className="text-sm">{queue.count}</p></div>
          <div className="rapid"><strong>Approved for digest</strong><p className="text-sm">{approved.count}</p></div>
        </div>

        <div className="grid gap-3 md:grid-cols-3 mt-6">
          <div className="rapid"><strong>Clinical trial snapshot</strong><p className="text-sm">{trials.count} registry records · snapshot {date(trials.generated_at)}</p></div>
          <div className="rapid"><strong>Source quality</strong><p className="text-sm">Preprints are labelled and excluded from public publication until reviewed.</p></div>
          <div className="rapid"><strong>Publication gate</strong><p className="text-sm">No candidate is added to the digest without an explicit approval record.</p></div>
        </div>

        <div className="disclaimer-box mt-6">
          <strong>How the gate works</strong>
          <p className="mt-1 text-sm">
            1. The pipeline fetches metadata and abstracts. 2. It strips HTML and creates an extractive
            summary from the abstract; if no abstract exists, it records a metadata-only item. 3.
            Deduplication uses DOI, PMID, or normalized title. 4. A reviewer approves or rejects each candidate with a note. 5. Only approved items are written to the digest. Trial records are
            registry snapshots and are not recommendations. The scheduled workflow can auto-approve
            all pending candidates and deploy; preprint labels remain intact.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 mt-6">
          <div className="card p-5">
            <h2 className="text-xl">Pipeline commands</h2>
            <pre className="mt-3 overflow-auto text-xs text-[#c9d6cc]">
              <code>{"python3 scripts/research_pipeline.py --max-candidates 15 --max-trials 12"}</code>
            </pre>
            <p className="mt-3 text-sm">
              Run this after a scheduled refresh or before review. It writes candidates, the review
              queue, and the trial snapshot. It never writes the public digest.
            </p>
          </div>
          <div className="card p-5">
            <h2 className="text-xl">Editorial review</h2>
            <pre className="mt-3 overflow-auto text-xs text-[#c9d6cc]">
              <code>{"python3 scripts/review.py list\npython3 scripts/review.py approve <candidate-id> --note \"reviewed\""}</code>
            </pre>
            <p className="mt-3 text-sm">
              Approval records the reviewer, timestamp, and note. Rejection removes the item from the
              queue. The digest is rebuilt from approved records only.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <div className="card p-5">
            <h2 className="text-xl">Latest pending review</h2>
            {pending.length === 0 ? (
              <p className="mt-2 text-sm">The queue is empty. Run the pipeline to prepare new candidates.</p>
            ) : (
              <ul className="mt-2 space-y-2 text-sm">
                {pending.map((item) => (
                  <li key={item.id} className="border-t border-white/10 pt-2 first:border-t-0 first:pt-0">
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-xs text-[#b9c6bc]">
                      {sourceTypeLabel(item)} · {item.source} · {date(item.date)} · <code>{item.id}</code>
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <Link className="text-link mt-3 inline-block" href="/admin/review/">Open review queue →</Link>
          </div>
          <div className="card p-5">
            <h2 className="text-xl">Try the output</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              <Link className="btn btn-ghost" href="/digest/">Research digest</Link>
              <Link className="btn btn-ghost" href="/research-tools/">Advanced research tools</Link>
              <Link className="btn btn-ghost" href="/trials/">Trial tracker</Link>
            </div>
            <p className="mt-3 text-sm">
              The digest contains approved records only. The trial page combines a registry snapshot
              with your local browser-based study notes.
            </p>
          </div>
        </div>

        {preserved && (
          <div className="mt-6 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-4 text-sm">
            <strong>Source outage handled safely</strong>
            <p className="mt-1">
              Fresh fetches were unavailable, so the previous candidate queue was preserved instead of
              being emptied. Refresh again when Europe PMC/ClinicalTrials.gov recover.
            </p>
          </div>
        )}

        {errors.length > 0 && (
          <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm">
            <strong>Source errors in the last run</strong>
            <ul className="mt-1 list-disc pl-5">
              {errors.map((error) => <li key={error}>{error}</li>)}
            </ul>
          </div>
        )}

        <p className="mt-4 text-xs text-[#8fa196]">
          Automated extractive summaries are not generative AI and are not medical advice. Peer-review
          status is reported from source metadata; verify the record before relying on it.
        </p>
      </div>
    </section>
  );
}