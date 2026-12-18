const labels: Record<string, string> = {
  established: "Established science",
  preclinical: "Preclinical / animal",
  human: "Human research",
  uncertain: "Early / uncertain",
  speculative: "Speculative / vision",
};

const kinds: Record<string, string> = {
  established: "badge-emerald",
  preclinical: "badge-cyan",
  human: "badge-violet",
  uncertain: "badge-amber",
  speculative: "badge-rose",
};

export function EvidenceBadge({ level, label }: { level: keyof typeof labels | string; label?: string }) {
  return (
    <span className={`badge ${kinds[level] ?? "badge-muted"}`} title={labels[level] ?? label}>
      {label ?? labels[level] ?? level}
    </span>
  );
}