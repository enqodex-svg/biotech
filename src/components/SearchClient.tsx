"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import lessons from "@/content/lessons.json";
import terms from "@/content/terms.json";
import scientists from "@/content/scientists.json";
import research from "@/content/research.json";
import simulations from "@/content/simulations.json";

type SearchItem = {
  title: string;
  href: string;
  type: string;
  description: string;
  evidence: string;
};

export function SearchClient() {
  const [query, setQuery] = useState("");

  const results = useMemo<SearchItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matches = (text: string) => text.toLowerCase().includes(q);
    return [
      ...lessons
        .filter((lesson) => matches(`${lesson.title} ${lesson.summary} ${lesson.simple}`))
        .map((lesson) => ({
          title: lesson.title,
          href: `/learn/${lesson.slug}/`,
          type: "Lesson",
          description: lesson.summary,
          evidence: lesson.evidence,
        })),
      ...terms
        .filter((term) => matches(`${term.term} ${term.category} ${term.definition} ${term.explanation}`))
        .map((term) => ({
          title: term.term,
          href: `/encyclopedia/${term.slug}/`,
          type: "Encyclopedia",
          description: term.definition,
          evidence: term.evidence,
        })),
      ...scientists
        .filter((scientist) => matches(`${scientist.name} ${scientist.field} ${scientist.summary}`))
        .map((scientist) => ({
          title: scientist.name,
          href: `/scientists/${scientist.slug}/`,
          type: "Scientist",
          description: scientist.summary,
          evidence: scientist.evidence,
        })),
      ...research
        .filter((item) => matches(`${item.title} ${item.topic} ${item.summary} ${item.whatKnown}`))
        .map((item) => ({
          title: item.title,
          href: `/research/${item.slug}/`,
          type: "Research",
          description: item.summary,
          evidence: item.evidence,
        })),
      ...simulations
        .filter((simulation) => matches(`${simulation.title} ${simulation.summary}`))
        .map((simulation) => ({
          title: simulation.title,
          href: `/simulations/${simulation.slug}/`,
          type: "Simulation",
          description: simulation.summary,
          evidence: simulation.evidence,
        })),
    ].slice(0, 20);
  }, [query]);

  return (
    <div>
      <label className="control">
        <span>Search lessons, terms, scientists, research, and simulations</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try CRISPR, telomere, Yamanaka, senescence…"
          className="rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-[#f1ecdf]"
        />
      </label>

      {!query.trim() && (
        <div className="card mt-5 p-5">
          <h2 className="text-xl">Search the platform</h2>
          <p className="mt-1 text-sm text-[#cbd9d5]">
            Use this for concept lookup. For a broad introduction, start with the learning academy
            or the research hub.
          </p>
        </div>
      )}

      {query.trim() && (
        <>
          <p className="tiny muted mt-4">
            {results.length} {results.length === 1 ? "result" : "results"}
          </p>
          <div className="mt-3 grid gap-2">
            {results.map((item) => (
              <Link key={`${item.type}-${item.title}`} href={item.href} className="card card-hover p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-muted">{item.type}</span>
                  <span className={`badge ${item.evidence === "established" ? "badge-emerald" : item.evidence === "preclinical" ? "badge-cyan" : "badge-amber"}`}>
                    {item.evidence}
                  </span>
                </div>
                <h2 className="mt-2 text-lg">{item.title}</h2>
                <p className="text-sm text-[#cbd9d5]">{item.description}</p>
              </Link>
            ))}
            {results.length === 0 && (
              <div className="card p-4">
                <h2 className="text-lg">No results</h2>
                <p className="text-sm text-[#cbd9d5]">Try a shorter term or a related concept.</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}