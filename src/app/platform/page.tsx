import type { Metadata } from "next";
import Link from "next/link";
import { anatomySystems, history, institutions, learningPaths, lessons, research, scientists, simulations, terms } from "@/content";

export const metadata: Metadata = {
  title: "Platform",
  description: "Explore the biotech and longevity platform: history, trials, institutions, paths, learner dashboard, AI tutor, research tools, and admin overview.",
};

export default function PlatformPage() {
  const modules = [
    { title: "History timeline", text: "Foundational discoveries and recent milestones in the life sciences.", href: "/history/", icon: "◷" },
    { title: "Clinical trial tracker", text: "Keep local notes on studies you are researching; not a registry.", href: "/trials/", icon: "⚕" },
    { title: "Research digest", text: "Approved records with automated extractive summaries.", href: "/digest/", icon: "▤" },
    { title: "Research operations", text: "Pipeline, review queue, and publication gate.", href: "/research-ops/", icon: "⚙" },
    { title: "Institution directory", text: "A starter directory of institutions and registries for exploration.", href: "/institutions/", icon: "⌂" },
    { title: "Learning paths", text: "Suggested sequences by level and goal.", href: "/paths/", icon: "◈" },
    { title: "Learner dashboard", text: "Short diagnostic, local progress, and a recommended route.", href: "/dashboard/", icon: "◎" },
    { title: "AI biology tutor", text: "Grounded retrieval over lessons, terms, and research notes.", href: "/tutor/", icon: "✦" },
    { title: "Advanced research tools", text: "Evidence filters, checklists, citation drafts, and CSV export.", href: "/research-tools/", icon: "⌗" },
    { title: "Admin overview", text: "Content inventory and platform status for maintainers.", href: "/admin/", icon: "☰" },
    { title: "Bookmarks", text: "Save pages for later in this browser.", href: "/bookmarks/", icon: "♢" },
  ];

  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Platform</p>
        <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">More ways to explore</h1>
        <p className="lead mt-4">
          Tools and records for studying biology, organizing research notes, and understanding the
          evidence behind longevity claims.
        </p>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <Link key={module.href} href={module.href} className="card card-hover p-5">
              <span className="text-2xl text-emerald" aria-hidden="true">{module.icon}</span>
              <h2 className="mt-3 text-xl">{module.title}</h2>
              <p className="text-sm text-[#d3ddd5]">{module.text}</p>
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan">
                Open <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="rapid"><strong>Lessons</strong><p className="text-sm">{lessons.length} core lessons.</p></div>
          <div className="rapid"><strong>Research notes</strong><p className="text-sm">{research.length} evidence summaries.</p></div>
          <div className="rapid"><strong>Scientists &amp; models</strong><p className="text-sm">{scientists.length} profiles · {simulations.length} simulations · {anatomySystems.length} anatomy systems.</p></div>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rapid"><strong>Encyclopedia</strong><p className="text-sm">{terms.length} terms.</p></div>
          <div className="rapid"><strong>Learning paths</strong><p className="text-sm">{learningPaths.length} suggested paths.</p></div>
          <div className="rapid"><strong>History</strong><p className="text-sm">{history.length} timeline entries.</p></div>
        </div>
        <div className="disclaimer-box mt-6">
          <strong>Maintainer note</strong>
          <p className="mt-1 text-sm">
            This is an educational static site. The admin overview is a content inventory, not a
            secure dashboard or a place to store sensitive data.
          </p>
        </div>
      </div>
    </section>
  );
}