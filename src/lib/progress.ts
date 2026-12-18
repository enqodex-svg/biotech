export const PROGRESS_KEY = "enqodex-lesson-progress";
export const PROGRESS_EVENT = "enqodex:progress";

export function readCompleted(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function writeCompleted(values: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify([...new Set(values)]));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {
    // Private mode or storage disabled: progress still works for this session.
  }
}

export function toggleCompleted(slug: string): string[] {
  const current = readCompleted();
  const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug];
  writeCompleted(next);
  return next;
}