import type { Metadata } from "next";
import { BookmarkList } from "@/components/BookmarkList";

export const metadata: Metadata = {
  title: "Bookmarks",
  description: "Saved pages stored locally in this browser.",
};

export default function BookmarksPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Bookmarks</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Your saved pages</h1>
        <p className="lead mt-4">
          Save pages from the header while studying. This list is stored only in your browser and
          is not synced or uploaded.
        </p>
        <div className="mt-6">
          <BookmarkList />
        </div>
      </div>
    </section>
  );
}