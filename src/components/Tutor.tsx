"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import lessons from "@/content/lessons.json";
import terms from "@/content/terms.json";
import research from "@/content/research.json";
import type { Lesson, ResearchItem, Term } from "@/content/types";

type Source = {
  title: string;
  href: string;
  kind: string;
  text: string;
};

export function Tutor() {
  const [query, setQuery] = useState("");

  const sources = useMemo<Source[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits = (text: string) => text.toLowerCase().includes(q);

    const lessonHits = (lessons as Lesson[]).filter((lesson) =>
      hits(`${lesson.title} ${lesson.summary} ${lesson.simple} ${lesson.theory.map((s) => s.body).join(" ")}`)
    );
    const termHits = (terms as Term[]).filter((term) =>
      hits(`${term.term} ${term.category} ${term.definition} ${term.explanation}`)
    );
    const researchHits = (research as ResearchItem[]).filter((item) =>
      hits(`${item.title} ${item.topic} ${item.summary} ${item.whatKnown} ${item.whatUncertain}`)
    );

    return [
      ...lessonHits.slice(0, 4).map((lesson) => ({
        title: lesson.title,
        href: `/learn/${lesson.slug}/`,
        kind: "Lesson",
        text: lesson.summary,
      })),
      ...termHits.slice(0, 4).map((term) => ({
        title: term.term,
        href: `/encyclopedia/${term.slug}/`,
        kind: "Encyclopedia",
        text: term.definition,
      })),
      ...researchHits.slice(0, 4).map((item) => ({
        title: item.title,
        href: `/research/${item.slug}/`,
        kind: "Research note",
        text: item.summary,
      })),
    ].slice(0, 8);
  }, [query]);

  return (
    <div>
      <label className="control">
        <span>Ask about biology, genetics, aging, or research evidence</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try telomere, CRISPR, senescence, DNA repair…"
          className="input"
        />
      </label>

      {!query.trim() && (
        <div className="disclaimer-box mt-4">
          <strong>Local retrieval tutor, not a medical advisor</strong>
          <p className="mt-1 text-sm">
            This tutor searches the site&apos;s own educational content. It returns excerpts and
            links for further reading; it does not generate personalized medical advice or claim
            that a therapy is proven.
          </p>
        </div>
      )}

      {query.trim() && (
        <>
          <p className="tiny muted mt-4">
            {sources.length} source {sources.length === 1 ? "result" : "results"}
          </p>
          <div className="mt-3 grid gap-2">
            {sources.map((source) => (
              <Link key={`${source.kind}-${source.title}`} href={source.href} className="card card-hover p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-muted">{source.kind}</span>
                </div>
                <h2 className="mt-2 text-lg">{source.title}</h2>
                <p className="text-sm text-[#d3ddd5]">{source.text}</p>
              </Link>
            ))}
            {sources.length === 0 && (
              <div className="disclaimer-box">
                <strong>No direct match</strong>
                <p className="mt-1 text-sm">
                  Try a broader term such as “DNA”, “cell”, “aging”, or “CRISPR”. This tutor does
                  not invent answers outside the available content.
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}