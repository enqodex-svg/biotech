import type { Metadata } from "next";
import { institutions } from "@/content";

export const metadata: Metadata = {
  title: "Research institution directory",
  description: "A directory of research institutions and clinical trial registries for exploration.",
};

export default function InstitutionsPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Research institution directory</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Places to follow the research</h1>
        <p className="lead mt-4">
          A starter directory of institutions and registries for exploration. Inclusion is not an
          endorsement, and this is not a comprehensive directory.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {institutions.map((institution) => (
            <article key={institution.name} className="card p-5">
              <h2 className="text-lg">{institution.name}</h2>
              <p className="text-sm text-[#d3ddd5]">{institution.focus}</p>
              <p className="tiny muted mt-2">{institution.country}</p>
              <a
                href={institution.url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-semibold text-cyan hover:text-emerald"
              >
                Visit official site <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
        <div className="disclaimer-box mt-6">
          <strong>Directory limitations</strong>
          <p className="mt-1 text-sm">
            Institution websites and programs change. This page is for discovery and does not
            verify current programs, collaborations, or clinical opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}