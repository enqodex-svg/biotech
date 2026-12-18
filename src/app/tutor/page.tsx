import type { Metadata } from "next";
import { Tutor } from "@/components/Tutor";

export const metadata: Metadata = {
  title: "AI biology tutor",
  description: "A local retrieval tutor for biology concepts, using the site's educational content.",
};

export default function TutorPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">AI biology tutor</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Ask and follow the sources</h1>
        <p className="lead mt-4">
          This tutor searches the platform&apos;s lessons, encyclopedia entries, and research notes.
          It returns short excerpts and links so you can verify the context.
        </p>
        <div className="mt-6">
          <Tutor />
        </div>
        <div className="disclaimer-box mt-6">
          <strong>Not a medical advisor</strong>
          <p className="mt-1 text-sm">
            The tutor is educational retrieval, not a clinician. It does not provide diagnosis,
            treatment, dosing, or personalized medical advice. If a question is about your health,
            contact a qualified professional.
          </p>
        </div>
      </div>
    </section>
  );
}