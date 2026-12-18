import Link from "next/link";
import {
  anatomySystems,
  lessons,
  research,
  scientists,
  simulations,
  terms,
} from "@/content";
import { RoadToImmortality } from "@/components/RoadToImmortality";
import { HeroScene } from "@/components/HeroScene";
import { HeroArt } from "@/components/HeroArt";
import { LessonCard, ResearchCard, ScientistCard, SimulationCard } from "@/components/Cards";
import { EvidenceBadge } from "@/components/EvidenceBadge";

const agingCards = [
  {
    title: "DNA damage and repair",
    text: "Genome instability is one hallmark of aging. Repair systems protect the genome, but damage and repair capacity change across tissues and over time.",
    href: "/learn/dna-rna-protein/",
    label: "Learn DNA and protein",
  },
  {
    title: "Cellular senescence",
    text: "Senescent cells stop dividing and can secrete signals. Senescence is context-dependent; clearing senescent cells is a research strategy, not a proven human therapy.",
    href: "/learn/aging-science/",
    label: "Learn aging science",
  },
  {
    title: "Mitochondria and metabolism",
    text: "Mitochondria influence energy, signaling, and stress responses. Mitochondrial dysfunction is linked to aging, but causality in humans is complex.",
    href: "/learn/aging-science/",
    label: "Learn aging science",
  },
  {
    title: "Stem cells and regeneration",
    text: "Stem cell function supports tissue maintenance. Rejuvenation strategies are studied; many remain preclinical and face safety and control challenges.",
    href: "/learn/stem-cells/",
    label: "Learn stem cells",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="shell">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">Biotechnology, longevity and aging research</p>
              <h1 className="display mt-4">Understand life. Decode aging. Explore the future of biology.</h1>
              <p className="lead mt-5">
                An interactive platform for learning how cells, genes, aging and emerging
                technologies fit together. Evidence labels show what is established, preclinical,
                human, uncertain, or speculative.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/learn/" className="btn btn-primary">Start learning</Link>
                <Link href="/research/" className="btn btn-ghost">Explore the research hub</Link>
              </div>
              <div className="hero-meta">
                <span className="badge badge-emerald">Educational, not medical advice</span>
                <span className="badge badge-muted">Preprints are not peer-reviewed</span>
                <span className="badge badge-muted">No proven human immortality</span>
              </div>
            </div>

            <div className="hero-art">
              <HeroArt />
              <HeroScene />
              <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-[#cbd9d5] backdrop-blur">
                <span className="text-emerald">●</span> Interactive cell · drag to orbit
              </div>
            </div>
          </div>

          <div className="stats-grid mt-10">
            <div className="stat"><strong>{lessons.length}</strong><span className="muted">interactive lessons</span></div>
            <div className="stat"><strong>{terms.length}</strong><span className="muted">encyclopedia entries</span></div>
            <div className="stat"><strong>{scientists.length}</strong><span className="muted">scientist profiles</span></div>
            <div className="stat"><strong>{research.length}</strong><span className="muted">evidence notes</span></div>
            <div className="stat"><strong>{simulations.length}</strong><span className="muted">interactive models</span></div>
          </div>

          <div className="roadmap-legend">
            <span><i className="text-emerald" /> Established science</span>
            <span><i className="text-cyan" /> Preclinical / animal</span>
            <span><i className="text-violet" /> Human research</span>
            <span><i className="text-amber" /> Early / uncertain</span>
            <span><i className="text-rose" /> Speculative / vision</span>
          </div>
        </div>
      </section>

      <RoadToImmortality />

      <section className="section">
        <div className="shell">
          <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <p className="eyebrow">Why aging is hard to simplify</p>
              <h2 className="heading mt-3">The science of aging</h2>
            </div>
            <p className="muted">
              Aging is not one mechanism. These four areas are useful entry points, but they interact.
            </p>
          </div>
          <div className="rapid-grid mt-6">
            {agingCards.map((card) => (
              <Link key={card.title} href={card.href} className="card card-hover rapid">
                <h3 className="text-lg">{card.title}</h3>
                <p className="text-sm text-[#cbd9d5]">{card.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan">
                  {card.label} <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-4">
            <Link href="/learn/aging-science/" className="text-link">Open the aging science lesson →</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Learning academy</p>
              <h2 className="heading mt-3">Start with the core science</h2>
            </div>
            <Link href="/learn/" className="text-link">All lessons →</Link>
          </div>
          <div className="lesson-grid mt-6">
            {lessons.slice(0, 4).map((lesson) => (
              <LessonCard key={lesson.slug} lesson={lesson} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <p className="eyebrow">Research hub</p>
              <h2 className="heading mt-3">What the evidence says — and what it does not</h2>
            </div>
            <Link href="/research/" className="text-link">All evidence notes →</Link>
          </div>
          <div className="research-grid mt-6">
            {research.slice(0, 3).map((item) => (
              <ResearchCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <p className="eyebrow">People and discoveries</p>
              <h2 className="heading mt-3">Scientists who shaped the field</h2>
            </div>
            <Link href="/scientists/" className="text-link">All profiles →</Link>
          </div>
          <div className="scientist-grid mt-6">
            {scientists.slice(0, 3).map((scientist) => (
              <ScientistCard key={scientist.slug} scientist={scientist} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <p className="eyebrow">Explore interactively</p>
              <h2 className="heading mt-3">Models, maps, and an anatomy explorer</h2>
            </div>
            <Link href="/simulations/" className="text-link">All simulations →</Link>
          </div>
          <div className="sim-grid mt-6">
            {simulations.slice(0, 3).map((simulation) => (
              <SimulationCard key={simulation.slug} simulation={simulation} />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/knowledge-map/" className="btn btn-ghost">Knowledge map</Link>
            <Link href="/anatomy/" className="btn btn-ghost">Anatomy explorer</Link>
            <Link href="/encyclopedia/" className="btn btn-ghost">Encyclopedia</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="disclaimer-box">
            <h2 className="text-xl">What this platform does not claim</h2>
            <ul className="mt-2 list-disc space-y-1 text-sm text-[#cbd9d5]">
              <li>It does not claim that aging has been reversed in humans or that immortality is achievable.</li>
              <li>It does not provide personalized medical advice, diagnosis, dosing, or treatment recommendations.</li>
              <li>It distinguishes basic science, animal/preclinical work, human research, uncertainty, and speculation.</li>
              <li>It is educational; clinical decisions should involve qualified clinicians and regulated care.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}