import type { Metadata } from "next";
import { PersonalizedLearning } from "@/components/PersonalizedLearning";

export const metadata: Metadata = {
  title: "Learner dashboard",
  description:
    "A local-first personalized learning dashboard with a short diagnostic, suggested paths, and browser-stored lesson progress.",
};

export default function DashboardPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Learner dashboard</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Your route, kept in your browser</h1>
        <p className="lead mt-4">
          Take a short diagnostic to choose a suggested path, then track local progress as you
          move through lessons. No account, server profile, or medical advice is involved.
        </p>
        <div className="mt-6">
          <PersonalizedLearning />
        </div>
      </div>
    </section>
  );
}