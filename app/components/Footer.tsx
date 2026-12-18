import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brand, navigation } from "@/lib/site";
import { BrandLockup } from "./BrandLockup";

const socialProfiles = [
  { label: "YouTube", href: brand.social.youtube },
  { label: "LinkedIn", href: brand.social.linkedin },
  { label: "GitHub", href: brand.social.github },
].filter((profile) => profile.href);

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-frame">
        <div className="footer-main">
          <div className="footer-brand-block">
            <BrandLockup compact />
            <p className="footer-tagline">{brand.tagline}</p>
            <p className="footer-philosophy">Explore deeper. Build what&apos;s next.</p>
          </div>
          <div className="footer-column">
            <span className="footer-label">Explore</span>
            {navigation.slice(1).map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
          </div>
          <div className="footer-column">
            <span className="footer-label">Connect</span>
            {socialProfiles.length ? (
              socialProfiles.map((profile) => (
                <a href={profile.href} key={profile.label} target="_blank" rel="noreferrer">
                  {profile.label} <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))
            ) : (
              <span className="footer-muted">Social profiles to be configured</span>
            )}
            {brand.contactEmail ? (
              <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>
            ) : (
              <span className="footer-muted">Contact details to be configured</span>
            )}
          </div>
          <Link className="footer-orbit-link" href="/articles">
            <span className="footer-orbit-link__icon"><ArrowUpRight size={22} aria-hidden="true" /></span>
            <span>Curiosity is a<br />good place to start.</span>
          </Link>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Beyond Runtime</span>
          <span>Independent engineering &amp; technology</span>
          <Link href="/">Back to the beginning <span aria-hidden="true">↑</span></Link>
        </div>
      </div>
    </footer>
  );
}
