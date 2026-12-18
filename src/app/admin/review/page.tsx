import type { Metadata } from "next";
import Link from "next/link";
import type { Phase3Batch, Phase3Candidate } from "@/content/types";
import queueData from "@/data/phase3_review_queue.json";
import approvedData from "@/data/phase3_approved.json";

export const metadata: Metadata = {
  title: "Research review queue",
  description: "Internal editorial review queue for Phase 3 research candidates.",
  robots: { index: false, follow: false },
};

const queue = queueData as Phase3Batch;
const approved = approvedData as Phase3Batch;
const items: Phase3Candidate[] = queue.items;
const journalItems = items.filter(
  (item) => item.source_type !== "preprint" && item.peer_review_status !== "not_peer_reviewed",
);
const preprintCount = items.length - journalItems.length;
const exhausted = items.length === 0 && approved.count > 0;

function date(value: string | undefined) {
  if (!value) return "Unknown date";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(parsed);
}

export default function ReviewPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Internal · Editorial review</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Review queue</h1>
        <p className="lead mt-4">
          These candidates have been fetched, normalized, and summarized. They are not published. Review
          source, summary, preprint status, and relevance before approving anything.
        </p>

        <div className="grid gap-3 md:grid-cols-3 mt-6">
          <div className="rapid"><strong>Queue</strong><p className="text-sm">{queue.count}</p></div>
          <div className="rapid"><strong>Last run</strong><p className="text-sm">{queue.generated_at || "No run"}</p></div>
          <div className="rapid"><strong>Source errors</strong><p className="text-sm">{queue.errors?.length ?? 0}</p></div>
        </div>

        <div className="card mt-6 p-5">
          <h2 className="text-xl">Recommended review order</h2>
          {exhausted ? (
            <>
              <p className="mt-1 text-sm">
                All {approved.count} candidates have been approved. The public digest is live; the
                queue is empty until the next pipeline run.
              </p>
              <Link className="text-link mt-2 inline-block" href="/digest/">Open the public digest →</Link>
            </>
          ) : (
            <>
              <p className="mt-1 text-sm">
                Start with the {journalItems.length} journal-article candidate{journalItems.length === 1 ? "" : "s"} first.
                The remaining {preprintCount} preprint candidate{preprintCount === 1 ? "" : "s"} need
                version and peer-review checks before publication.
              </p>
              {journalItems.length === 0 ? (
                <p className="mt-2 text-sm">No journal-article candidates in this queue.</p>
              ) : (
                <ol className="mt-3 space-y-2 text-sm">
                  {journalItems.map((item) => (
                    <li key={item.id} className="border-t border-white/10 pt-2 first:border-t-0 first:pt-0">
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-xs text-[#b9c6bc]">
                        {item.source} · {date(item.date)} · <code>{item.id}</code>
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </>
          )}
        </div>

        <div className="card mt-4 p-5">
          <h2 className="text-xl">Review actions</h2>
          <pre className="mt-3 overflow-auto text-xs text-[#c9d6cc]">
            <code>{"python3 scripts/review.py list\npython3 scripts/review.py approve <candidate-id> --note \"reviewed\""}</code>
          </pre>
          <p className="mt-2 text-sm">
            Approval or rejection is a local CLI action that updates the approved set and digest. This
            page is a read-only preview; there is no public “one-click publish” button.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="disclaimer-box mt-6">
            <strong>Queue is empty</strong>
            <p className="mt-1 text-sm">Run <code>python3 scripts/research_pipeline.py</code> to prepare candidates.</p>
          </div>
        ) : (
          <div className="mt-6 grid gap-3">
            {items.map((item) => (
              <article key={item.id} className="card p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-amber-400/10 px-2 py-1 text-amber-300">{item.review_status}</span>
                  <span className="rounded-full bg-white/5 px-2 py-1 text-[#b9c6bc]">{item.source_type}</span>
                  <span className="rounded-full bg-white/5 px-2 py-1 text-[#b9c6bc]">{item.peer_review_status}</span>
                  <span className="rounded-full bg-white/5 px-2 py-1 text-[#b9c6bc]">{item.summary_method}</span>
                </div>
                <h2 className="mt-3 text-xl">{item.title}</h2>
                <p className="mt-1 text-xs text-[#b9c6bc]">
                  {item.source} · {date(item.date)} · <code>{item.id}</code> · {item.category}
                </p>
                <p className="mt-3 text-sm leading-6 text-[#dce5dd]">{item.summary}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs">
                  {item.doi && <a className="text-cyan" href={`https://doi.org/${item.doi}`} target="_blank" rel="noreferrer">DOI ↗</a>}
                  {item.pmid && <a className="text-cyan" href={`https://pubmed.ncbi.nlm.nih.gov/${item.pmid}/`} target="_blank" rel="noreferrer">PubMed ↗</a>}
                  <Link className="text-cyan" href={item.url} target="_blank" rel="noreferrer">Source ↗</Link>
                </div>
                <p className="mt-3 text-xs text-[#8fa196]">
                  Verification: {item.verification_status} · Evidence label: {item.evidence_label}
                </p>
              </article>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          <Link className="btn btn-ghost" href="/research-ops/">Research operations</Link>
          <Link className="btn btn-ghost" href="/digest/">Public digest</Link>
        </div>
      </div>
    </section>
  );
}