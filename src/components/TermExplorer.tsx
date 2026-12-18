"use client";

import { useMemo, useState } from "react";
import type { Term } from "@/content/types";
import { TermCard } from "./Cards";

export function TermExplorer({ terms }: { terms: Term[] }) {
  const letters = ["All", ...Array.from(new Set(terms.map((term) => term.term[0].toUpperCase())))].sort();
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((term) => {
      const matchesLetter = letter === "All" || term.term.toUpperCase().startsWith(letter);
      const matchesQuery =
        !q ||
        `${term.term} ${term.category} ${term.definition} ${term.explanation}`.toLowerCase().includes(q);
      return matchesLetter && matchesQuery;
    });
  }, [letter, query, terms]);

  return (
    <div>
      <div className="mb-5 grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
        <label className="control">
          <span>Search the encyclopedia</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try CRISPR, senescence, telomere…"
            className="rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-[#f1ecdf]"
          />
        </label>
        <div className="letter-filter" role="group" aria-label="Filter by letter">
          {letters.map((item) => (
            <button
              key={item}
              type="button"
              className="filter-btn"
              aria-pressed={letter === item}
              onClick={() => setLetter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <p className="tiny muted">
        Showing {filtered.length} of {terms.length} terms. Evidence labels describe the current
        understanding; they are not individual study results.
      </p>
      <div className="term-grid mt-4">
        {filtered.map((term) => (
          <TermCard key={term.slug} term={term} />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="card mt-4 p-5">
          <h3 className="text-lg">No matching terms</h3>
          <p className="text-sm text-[#cbd9d5]">Try a broader term or clear the search.</p>
        </div>
      )}
    </div>
  );
}