import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: "Important information about the educational scope of this biotechnology and longevity platform.",
};

export default function MedicalDisclaimerPage() {
  return (
    <section className="section">
      <div className="shell prose">
        <p className="eyebrow">Medical disclaimer</p>
        <h1 className="heading mt-3">This is education, not clinical care</h1>
        <p>
          This platform is intended for general education and research awareness. It does not
          provide medical advice, diagnosis, treatment recommendations, dosing guidance, or
          personalized risk assessments.
        </p>
        <h2>No personalized medical advice</h2>
        <p>
          Always consult a qualified healthcare professional about your health, symptoms,
          medications, pregnancy, or a medical condition. Do not change or stop a treatment based
          only on content on this site.
        </p>
        <h2>Research is not proof</h2>
        <p>
          Preclinical or animal findings may not translate to humans. Early or uncertain human
          evidence may not be durable. Speculative or visionary material is labeled as such. A
          preprint is not peer-reviewed.
        </p>
        <h2>Clinical trials</h2>
        <p>
          Trial listings describe studies; they are not recommendations to participate. Participation
          should be discussed with a clinical team and reviewed against eligibility, risk, and
          informed-consent requirements.
        </p>
        <h2>Accuracy and updates</h2>
        <p>
          Scientific knowledge changes. Content is reviewed where possible, but errors or gaps may
          exist. If you believe something is inaccurate, contact the project team with sources and
          context.
        </p>
        <div className="disclaimer-box mt-6">
          <strong>If you have a medical emergency</strong>
          <p className="mt-1">Contact local emergency services immediately.</p>
        </div>
      </div>
    </section>
  );
}