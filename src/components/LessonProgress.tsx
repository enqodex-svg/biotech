"use client";

import { useEffect, useState } from "react";
import { PROGRESS_EVENT, readCompleted, toggleCompleted } from "@/lib/progress";

export function LessonProgress({ slug, total }: { slug: string; total: number }) {
  const [completed, setCompleted] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const sync = () => setCompleted(readCompleted());
    setCompleted(readCompleted());
    setMounted(true);
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isDone = completed.includes(slug);

  function toggle() {
    setCompleted(toggleCompleted(slug));
  }

  return (
    <div className="rapid">
      <strong>Your learning progress</strong>
      <p className="text-sm">
        {mounted ? `${completed.length} of ${total} lessons completed across the site` : "Loading local progress…"}
      </p>
      <button
        type="button"
        className={`btn mt-2 ${isDone ? "btn-ghost" : "btn-primary"}`}
        onClick={toggle}
        aria-pressed={isDone}
      >
        {isDone ? "Mark lesson incomplete" : "Mark lesson complete"}
      </button>
      <p className="tiny mt-2 text-[#8fa6a1]">
        Progress is stored in this browser with localStorage. Clearing site data will reset it.
      </p>
    </div>
  );
}