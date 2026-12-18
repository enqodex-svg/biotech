import type { Metadata } from "next";
import Link from "next/link";
import { PathExplorer } from "@/components/PathExplorer";

export const metadata: Metadata = {
  title: "Personalized learning paths",
  description: "Choose a learning path by level and goal to explore core biotechnology lessons.",
};

export default function PathsPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Personalized learning paths</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">A route through the science</h1>
        <p className="lead mt-4">
          Select a path by level and goal. Paths are suggested sequences, not requirements; use
          the lessons, simulations, encyclopedia, and research notes as needed.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/dashboard/" className="btn btn-primary">
            Take the 3-question diagnostic
          </Link>
          <Link href="/simulations/" className="btn btn-ghost">
            Explore simulations
          </Link>
        </div>
        <div className="mt-6">
          <PathExplorer />
        </div>
      </div>
    </section>
  );
}