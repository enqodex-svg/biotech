"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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

export function BookmarkList() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    setBookmarks(readBookmarks());
  }, []);

  const persist = (next: Bookmark[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures; the in-page list still updates.
    }
    setBookmarks(next);
  };

  const remove = (href: string) => persist(bookmarks.filter((item) => item.href !== href));
  const clear = () => persist([]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#d3ddd5]">
          {bookmarks.length} saved {bookmarks.length === 1 ? "page" : "pages"}
        </p>
        {bookmarks.length > 0 && (
          <button type="button" className="btn btn-ghost" onClick={clear}>
            Clear all
          </button>
        )}
      </div>

      {bookmarks.length === 0 ? (
        <div className="disclaimer-box mt-4">
          <strong>No bookmarks yet</strong>
          <p className="mt-1 text-sm">
            Open any lesson, encyclopedia entry, research note, scientist profile, simulation,
            anatomy system, or tool and choose “Save” in the header. Your bookmarks stay in this
            browser.
          </p>
        </div>
      ) : (
        <ul className="mt-4 grid gap-2">
          {bookmarks.map((item) => (
            <li key={item.href} className="card card-hover flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <Link href={item.href} className="font-semibold text-cyan hover:text-emerald">
                  {item.title}
                </Link>
                <p className="tiny muted break-all">{item.href}</p>
              </div>
              <button type="button" className="btn btn-ghost" onClick={() => remove(item.href)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="disclaimer-box mt-4">
        <strong>Local-only bookmarks</strong>
        <p className="mt-1 text-sm">
          Bookmarks are stored in this browser&apos;s local storage. They are not synced across
          devices and are not a personal data profile.
        </p>
      </div>
    </div>
  );
}