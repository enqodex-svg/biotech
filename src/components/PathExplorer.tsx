"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { learningPaths, lessons } from "@/content";
import type { LearningPath } from "@/content/types";

export function PathExplorer() {
  const [level, setLevel] = useState("All");
  const [goal, setGoal] = useState("All");

  const filtered = useMemo(() => {
    return learningPaths.filter((path) => {
      const levelMatch = level === "All" || path.level === level;
      const goalMatch = goal === "All" || path.goal.toLowerCase().includes(goal.toLowerCase());
      return levelMatch && goalMatch;
    });
  }, [goal, level]);

  const lessonMap = new Map(lessons.map((lesson) => [lesson.slug, lesson]));

  return (
    <div>
      <div className="mb-5 grid gap-3 md:grid-cols-[1fr_1fr] md:items-end">
        <label className="control">
          <span>Filter by level</span>
          <select value={level} onChange={(event) => setLevel(event.target.value)} className="select">
            <option>All</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </label>
        <label className="control">
          <span>Filter by goal</span>
          <input
            type="search"
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
            placeholder="Try genetics, regeneration, aging…"
            className="input"
          />
        </label>
      </div>

      <div className="grid gap-3">
        {filtered.map((path: LearningPath) => (
          <article key={path.slug} className="card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-muted">{path.level}</span>
              <span className="badge badge-muted">{path.lessons.length} lessons</span>
            </div>
            <h2 className="mt-2 text-xl">{path.title}</h2>
            <p className="text-sm text-[#d3ddd5]">{path.goal}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {path.lessons.map((slug) => {
                const lesson = lessonMap.get(slug);
                return lesson ? (
                  <li key={slug}>
                    <Link href={`/learn/${slug}/`} className="text-cyan hover:text-emerald">
                      {lesson.title}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <p className="mt-4 text-sm text-[#d3ddd5]">No paths match those filters.</p>}
    </div>
  );
}