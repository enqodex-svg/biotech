import Link from "next/link";
import type { Lesson, ResearchItem, Scientist, Simulation, Term } from "@/content/types";
import { EvidenceBadge } from "./EvidenceBadge";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <Link href={`/learn/${lesson.slug}/`} className="card card-hover lesson-card">
      <div className="flex flex-wrap items-center gap-2">
        <EvidenceBadge level={lesson.evidence} />
        <span className="badge badge-muted">{lesson.level}</span>
        <span className="badge badge-muted">{lesson.duration}</span>
      </div>
      <h3 className="text-xl">{lesson.title}</h3>
      <p className="text-sm">{lesson.summary}</p>
      <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan">
        Read lesson <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

export function TermCard({ term }: { term: Term }) {
  return (
    <Link href={`/encyclopedia/${term.slug}/`} className="card card-hover term-card">
      <div className="flex flex-wrap items-center gap-2">
        <EvidenceBadge level={term.evidence} />
        <span className="badge badge-muted">{term.category}</span>
      </div>
      <h3 className="text-xl">{term.term}</h3>
      <p className="text-sm">{term.definition}</p>
      <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan">
        Read entry <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

export function ScientistCard({ scientist }: { scientist: Scientist }) {
  return (
    <Link href={`/scientists/${scientist.slug}/`} className="card card-hover scientist-card">
      <div className="flex flex-wrap items-center gap-2">
        <EvidenceBadge level={scientist.evidence} />
        <span className="badge badge-muted">{scientist.field}</span>
      </div>
      <h3 className="text-xl">{scientist.name}</h3>
      <p className="text-sm">{scientist.summary}</p>
      <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan">
        Profile <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

export function ResearchCard({ item }: { item: ResearchItem }) {
  return (
    <Link href={`/research/${item.slug}/`} className="card card-hover research-card">
      <div className="flex flex-wrap items-center gap-2">
        <EvidenceBadge level={item.evidence} />
        <span className="badge badge-muted">{item.topic}</span>
      </div>
      <h3 className="text-xl">{item.title}</h3>
      <p className="text-sm">{item.summary}</p>
      <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan">
        Evidence note <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

export function SimulationCard({ simulation }: { simulation: Simulation }) {
  return (
    <Link href={`/simulations/${simulation.slug}/`} className="card card-hover sim-card">
      <div className="flex flex-wrap items-center gap-2">
        <EvidenceBadge level={simulation.evidence} />
        <span className="badge badge-muted">Interactive</span>
      </div>
      <h3 className="text-xl">{simulation.title}</h3>
      <p className="text-sm">{simulation.summary}</p>
      <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan">
        Open model <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}