import Link from "next/link";

const groups = [
  {
    title: "Learn",
    links: [
      ["Learning academy", "/learn/"],
      ["Encyclopedia", "/encyclopedia/"],
      ["Scientists", "/scientists/"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["Research hub", "/research/"],
      ["Research digest", "/digest/"],
      ["Research operations", "/research-ops/"],
      ["Simulations", "/simulations/"],
      ["Anatomy explorer", "/anatomy/"],
    ],
  },
  {
    title: "Tools",
    links: [
      ["Learner dashboard", "/dashboard/"],
      ["Advanced research tools", "/research-tools/"],
      ["Knowledge map", "/knowledge-map/"],
      ["Search", "/search/"],
      ["Platform", "/platform/"],
      ["Bookmarks", "/bookmarks/"],
      ["Roadmap", "/#road-to-immortality"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <p className="eyebrow">Biotech &amp; Longevity</p>
            <p className="mt-2 max-w-sm">
              An educational platform for understanding aging, biotechnology and the
              evidence behind longevity research. Not a medical device or clinical advice service.
            </p>
          </div>
          {groups.map((group) => (
            <div key={group.title}>
              <p className="muted tiny" style={{ textTransform: "uppercase", letterSpacing: "0.12em" }}>
                {group.title}
              </p>
              <div className="mt-1">
                {group.links.map(([label, href]) => (
                  <Link key={href} href={href}>{label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-4 text-xs md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Biotech &amp; Longevity. Built for education and research awareness.</p>
          <p>
            No personalized medical advice. Preprints are not peer-reviewed.{" "}
            <Link href="/medical-disclaimer/" className="text-cyan">Medical disclaimer</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}