"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { learningPaths, lessons } from "@/content";
import type { LearningPath } from "@/content/types";
import { PROGRESS_EVENT, PROGRESS_KEY, readCompleted } from "@/lib/progress";

const PROFILE_KEY = "enqodex-learner-profile";

type Profile = {
  goal: string;
  level: string;
  pathSlug: string;
  updatedAt: string;
};

function loadProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Profile>;
    if (!parsed.goal || !parsed.level || !parsed.pathSlug) return null;
    return {
      goal: parsed.goal,
      level: parsed.level,
      pathSlug: parsed.pathSlug,
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function PersonalizedLearning() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [goal, setGoal] = useState("foundations");
  const [level, setLevel] = useState("Beginner");

  useEffect(() => {
    const loaded = loadProfile();
    setProfile(loaded);
    if (loaded) {
      setGoal(loaded.goal);
      setLevel(loaded.level);
    }
    setCompleted(readCompleted());

    const sync = () => setCompleted(readCompleted());
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const path =
    learningPaths.find((entry) => entry.slug === profile?.pathSlug) ??
    learningPaths.find((entry) => entry.level === level) ??
    learningPaths[0];

  const lessonMap = new Map(lessons.map((lesson) => [lesson.slug, lesson]));
  const completedInPath = path.lessons.filter((slug) => completed.includes(slug)).length;
  const progress = path.lessons.length ? Math.round((completedInPath / path.lessons.length) * 100) : 0;
  const firstIncomplete = path.lessons.find((slug) => !completed.includes(slug)) ?? path.lessons[0];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const selectedPath = learningPaths.find((entry) => entry.slug === goal) ?? learningPaths[0];
    const next: Profile = {
      goal,
      level,
      pathSlug: selectedPath.slug,
      updatedAt: new Date().toISOString(),
    };
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
      } catch {
        // Local profile is optional; the recommendation still works for this session.
      }
    }
    setProfile(next);
    setShowForm(false);
  }

  function resetProfile() {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(PROFILE_KEY);
      } catch {
        // Ignore storage failures.
      }
    }
    setProfile(null);
    setShowForm(false);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow">Personal diagnostic</p>
            <h2 className="mt-1 text-2xl">Find your route</h2>
          </div>
          {profile && !showForm && (
            <button type="button" className="btn btn-ghost" onClick={() => setShowForm(true)}>
              Retake diagnostic
            </button>
          )}
        </div>

        {!profile || showForm ? (
          <form onSubmit={submit} className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <label className="control">
              <span>Your goal</span>
              <select value={goal} onChange={(event) => setGoal(event.target.value)} className="select">
                {learningPaths.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="control">
              <span>Your experience</span>
              <select value={level} onChange={(event) => setLevel(event.target.value)} className="select">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </label>
            <button type="submit" className="btn btn-primary md:mb-1">
              Build my path
            </button>
          </form>
        ) : (
          <>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="badge badge-muted">{profile.level}</span>
              <span className="badge badge-muted">{path.lessons.length} lessons</span>
              <span className="badge badge-emerald">{completedInPath}/{path.lessons.length} complete</span>
            </div>
            <h2 className="mt-3 text-2xl">{path.title}</h2>
            <p className="mt-1 text-sm text-[#d3ddd5]">{path.goal}</p>
            <p className="mt-3 text-sm">
              This is a suggested sequence based on your goal and experience. It is educational
              guidance, not medical advice or a required curriculum.
            </p>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-[#b9c7c1]">
                <span>Path progress</span>
                <span>{progress}%</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-emerald" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ol className="mt-4 space-y-2">
              {path.lessons.map((slug, index) => {
                const lesson = lessonMap.get(slug);
                if (!lesson) return null;
                const done = completed.includes(slug);
                return (
                  <li key={slug} className="flex flex-wrap items-center justify-between gap-2 rounded border border-white/10 px-3 py-2">
                    <span className="flex items-center gap-2 text-sm">
                      <span className={`mono ${done ? "text-emerald" : "text-[#8fa6a1]"}`}>{String(index + 1).padStart(2, "0")}</span>
                      <Link href={`/learn/${slug}/`} className={done ? "text-[#b9c7c1] line-through" : "text-cyan hover:text-emerald"}>
                        {lesson.title}
                      </Link>
                      {done && <span className="badge badge-emerald">Complete</span>}
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="mt-4 flex flex-wrap gap-2">
              {firstIncomplete && (
                <Link href={`/learn/${firstIncomplete}/`} className="btn btn-primary">
                  Continue: {lessonMap.get(firstIncomplete)?.title ?? "next lesson"}
                </Link>
              )}
              <button type="button" className="btn btn-ghost" onClick={resetProfile}>
                Reset profile
              </button>
            </div>
          </>
        )}
      </section>

      <aside className="grid gap-3">
        <div className="rapid">
          <strong>How this works</strong>
          <p className="text-sm">
            Three choices set a suggested path. Your profile is stored only in this browser with
            localStorage; there is no account and no server-side profile. Lesson completion is
            also local.
          </p>
        </div>
        <div className="rapid">
          <strong>Your local progress</strong>
          <p className="text-sm">
            {completed.length} lesson{completed.length === 1 ? "" : "s"} marked complete across the
            site. Clearing browser data will remove this progress.
          </p>
        </div>
        <div className="disclaimer-box">
          <strong>Not a medical advisor</strong>
          <p className="text-sm mt-1">
            Learning recommendations are not diagnosis, treatment, or medical advice. If you have
            a health condition, work with a qualified clinician.
          </p>
        </div>
      </aside>
    </div>
  );
}