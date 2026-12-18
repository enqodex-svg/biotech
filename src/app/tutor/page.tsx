import type { Metadata } from "next";
import { Tutor } from "@/components/Tutor";

export const metadata: Metadata = {
  title: "AI biology tutor",
  description: "A conversational, retrieval-grounded AI biology tutor using the site's educational content and sources.",
};

export default function TutorPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">AI biology tutor</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Ask and follow the sources</h1>
        <p className="lead mt-4">
          This tutor searches the platform&apos;s lessons, encyclopedia entries, and research notes.
          Ask a question, then follow up. It returns a short grounded summary and source links so
          you can verify the context; it does not use an external language model or invent claims.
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