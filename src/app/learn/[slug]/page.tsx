import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lessons } from "@/content";
import { LessonDiagram } from "@/components/LessonDiagram";
import { LessonQuiz } from "@/components/LessonQuiz";
import { LessonProgress } from "@/components/LessonProgress";
import { EvidenceBadge } from "@/components/EvidenceBadge";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lesson = lessons.find((item) => item.slug === slug);
  if (!lesson) return { title: "Lesson not found" };
  return {
    title: lesson.title,
    description: lesson.summary,
  };
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = lessons.find((item) => item.slug === slug);
  if (!lesson) notFound();

  return (
    <section className="section">
      <div className="shell">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
          <div>
            <p className="eyebrow">{lesson.level} · {lesson.duration}</p>
            <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">{lesson.title}</h1>
            <p className="lead mt-4">{lesson.summary}</p>
            <div className="hero-meta">
              <EvidenceBadge level={lesson.evidence} />
              <span className="badge badge-muted">Educational content</span>
              <span className="badge badge-muted">Not personalized medical advice</span>
            </div>
          </div>
          <div className="card p-4">
            <p className="tiny uppercase tracking-[0.14em] text-emerald">In this lesson</p>
            <ul className="mt-2 space-y-1 text-sm text-[#cbd9d5]">
              <li>Simple explanation</li>
              <li>Scientific theory</li>
              <li>Diagram</li>
              <li>Real example</li>
              <li>References</li>
              <li>Quiz</li>
            </ul>
            <div className="mt-4 border-t border-white/10 pt-4">
              <LessonProgress slug={lesson.slug} total={lessons.length} />
            </div>
          </div>
        </div>

        <div className="prose mt-10">
          <h2>Plain-language explanation</h2>
          <p>{lesson.simple}</p>

          <h2>Scientific theory</h2>
          {lesson.theory.map((section) => (
            <div key={section.heading}>
              <h3>{section.heading}</h3>
              <p>{section.body}</p>
            </div>
          ))}

          <h2>Diagram</h2>
          <div className="diagram-frame p-3">
            <LessonDiagram kind={lesson.diagram.kind} />
          </div>
          <p className="tiny muted">{lesson.diagram.caption}</p>

          <h2>Example</h2>
          <p>{lesson.example}</p>

          <h2>References</h2>
          <ul>
            {lesson.references.map((reference) => (
              <li key={reference}>{reference}</li>
            ))}
          </ul>

          <h2>Check your understanding</h2>
          <LessonQuiz questions={lesson.quiz} />
        </div>
      </div>
    </section>
  );
}