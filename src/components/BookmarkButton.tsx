"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "biotech-bookmarks-v1";

type Bookmark = {
  href: string;
  title: string;
  savedAt: string;
};

function readBookmarks(): Bookmark[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Bookmark[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item && typeof item.href === "string" && typeof item.title === "string"
    );
  } catch {
    return [];
  }
}

export function BookmarkButton() {
  const [href, setHref] = useState("");
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setHref(window.location.pathname);
    const current = readBookmarks();
    setBookmarks(current);
    setSaved(current.some((item) => item.href === window.location.pathname));
  }, []);

  const toggle = () => {
    if (!href) return;
    const current = readBookmarks();
    const exists = current.some((item) => item.href === href);
    const next = exists
      ? current.filter((item) => item.href !== href)
      : [
          {
            href,
            title: document.title || "Page",
            savedAt: new Date().toISOString(),
          },
          ...current,
        ].slice(0, 50);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage may be unavailable; the toggle still reflects the session state.
    }
    setBookmarks(next);
    setSaved(!exists);
  };

  return (
    <button
      type="button"
      className="btn btn-ghost bookmark-button"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? "Remove this page from bookmarks" : "Bookmark this page"}
      title={saved ? "Remove bookmark" : "Bookmark page"}
    >
      <span aria-hidden="true">{saved ? "✓" : "♢"}</span>
      <span className="bookmark-label">{saved ? "Saved" : "Save"}</span>
    </button>
  );
}