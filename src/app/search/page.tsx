import type { Metadata } from "next";
import { SearchClient } from "@/components/SearchClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Search lessons, encyclopedia terms, scientists, research notes, and interactive simulations.",
};

export default function SearchPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Search</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Find a concept, a scientist, or a model</h1>
        <div className="mt-6">
          <SearchClient />
        </div>
      </div>
    </section>
  );
}