import type { Metadata } from "next";
import Link from "next/link";
import type { Phase3Batch } from "@/content/types";
import approvedData from "@/data/phase3_approved.json";

export const metadata: Metadata = {
  title: "Research digest",
  description: "Approved, editorially reviewed research records and extractive summaries.",
};

const approved = approvedData as Phase3Batch;

function date(value: string | undefined) {
  if (!value) return "Unknown date";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(parsed);
}

function sourceType(item: { source_type: string; peer_review_status: string }) {
  if (item.source_type === "preprint" || item.peer_review_status === "not_peer_reviewed") return "Preprint";
  return "Journal article";
}

export default function DigestPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Research digest</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Approved research, in plain language</h1>
        <p className="lead mt-4">
          This digest is built only from records with an editorial approval record. Summaries are
          automated extractions from abstracts or source metadata; they are not new claims and not
          medical advice.
        </p>

        {approved.items.length === 0 ? (
          <div className="disclaimer-box mt-6">
            <strong>No approved records yet</strong>
            <p className="mt-1 text-sm">
              The research pipeline prepares candidates and a trial snapshot. Reviewers approve records
              through the CLI; only approved records appear here.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link className="btn btn-ghost" href="/research-ops/">Open research operations</Link>
              <Link className="btn btn-ghost" href="/trials/">Trial tracker</Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 mt-6">
            {approved.items.map((item) => (
              <article key={item.id} className="card p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-emerald">Approved</span>
                  <span className="rounded-full bg-white/5 px-2 py-1 text-[#b9c6bc]">{sourceType(item)}</span>
                  <span className="rounded-full bg-white/5 px-2 py-1 text-[#b9c6bc]">{item.summary_method === "abstract_extract" ? "Abstract extract" : "Metadata-only"}</span>
                </div>
                <h2 className="mt-3 text-xl">{item.title}</h2>
                <p className="mt-1 text-xs text-[#b9c6bc]">
                  {item.source} · {date(item.date)} · <code>{item.id}</code>
                </p>
                <p className="mt-3 text-sm leading-6 text-[#dce5dd]">{item.summary}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs">
                  {item.doi && <a className="text-cyan" href={`https://doi.org/${item.doi}`} target="_blank" rel="noreferrer">DOI ↗</a>}
                  {item.pmid && <a className="text-cyan" href={`https://pubmed.ncbi.nlm.nih.gov/${item.pmid}/`} target="_blank" rel="noreferrer">PubMed ↗</a>}
                  <Link className="text-cyan" href={item.url} target="_blank" rel="noreferrer">Source ↗</Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="disclaimer-box mt-6">
          <strong>Editorial boundary</strong>
          <p className="mt-1 text-sm">
            Approval means the record was reviewed for source, summary, and publication hygiene. It does
            not prove scientific validity, safety, or clinical benefit. Preprints remain preprints unless
            a peer-reviewed version is reviewed. Do not use this page to decide about treatment.
          </p>
        </div>
      </div>
    </section>
  );
}