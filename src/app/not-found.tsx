import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="shell prose">
        <p className="eyebrow">404</p>
        <h1 className="heading mt-3">Page not found</h1>
        <p>The page you requested does not exist or has moved.</p>
        <p>
          <Link href="/" className="text-link">Return to the homepage →</Link>
        </p>
      </div>
    </section>
  );
}