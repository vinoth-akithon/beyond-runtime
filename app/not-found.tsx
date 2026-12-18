import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found page-frame">
      <span className="eyebrow"><span className="eyebrow__dash" />OUT OF RANGE / 404</span>
      <h1>This page is beyond<br /><em>the known boundary.</em></h1>
      <p className="not-found__description">The link may have shifted, or the page may not exist yet. Let&apos;s find another path.</p>
      <div className="not-found__actions">
        <Link href="/" className="button button--primary"><ArrowLeft size={16} /> Back home</Link>
        <Link href="/articles" className="text-link">Browse articles <ArrowUpRight size={15} /></Link>
      </div>
    </section>
  );
}
