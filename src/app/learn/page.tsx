import type { Metadata } from "next";
import { lessons } from "@/content";
import { LessonCard } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Learning Academy",
  description:
    "Beginner-to-advanced lessons in cell biology, DNA, genetics, CRISPR, epigenetics, stem cells, regenerative medicine, synthetic biology, neuroscience, immunology, bioinformatics, and aging.",
};

export default function LearnPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Biotechnology learning academy</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Learn life, one mechanism at a time</h1>
        <p className="lead mt-4">
          Each lesson pairs a beginner-friendly explanation with scientific theory, a diagram,
          an example, references, and a short quiz. Levels are guidance, not gates.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="rapid"><strong>Beginner</strong><p className="text-sm">Core concepts and vocabulary.</p></div>
          <div className="rapid"><strong>Intermediate</strong><p className="text-sm">Mechanisms, evidence, and trade-offs.</p></div>
          <div className="rapid"><strong>Advanced</strong><p className="text-sm">Research context and uncertainty.</p></div>
        </div>
        <div className="lesson-grid mt-8">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>
      </div>
    </section>
  );
}