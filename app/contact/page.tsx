import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageSquareText } from "lucide-react";
import { absoluteUrl, brand } from "@/lib/site";
import { ContactForm } from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Beyond Runtime about engineering, AI, emerging technology, and ideas worth exploring.",
  ...(absoluteUrl("/contact") ? { alternates: { canonical: absoluteUrl("/contact") } } : {}),
};

const profiles = [
  { label: "YouTube", href: brand.social.youtube },
  { label: "LinkedIn", href: brand.social.linkedin },
  { label: "GitHub", href: brand.social.github },
].filter((profile) => profile.href);

export default function ContactPage() {
  return (
    <section className="contact-page page-frame">
      <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Contact</span></div>
      <div className="contact-layout">
        <div className="contact-copy">
          <span className="eyebrow"><span className="eyebrow__dash" />A CONVERSATION STARTS HERE</span>
          <h1>Every good idea<br /><em>starts somewhere.</em></h1>
          <p>Have a question, a thoughtful correction, a collaboration idea, or a technology worth exploring? Send a note.</p>
          <div className="contact-side-note"><span className="contact-side-note__icon"><MessageSquareText size={17} /></span><div><strong>No contact details invented.</strong><span>Optional social profiles and a public email appear here only after they are configured.</span></div></div>
          {profiles.length ? <div className="contact-profiles"><span>ELSEWHERE</span>{profiles.map((profile) => <a key={profile.label} href={profile.href} target="_blank" rel="noreferrer">{profile.label} <ArrowUpRight size={13} /></a>)}</div> : <div className="contact-profiles"><span>ELSEWHERE</span><p>Social profile links to be configured.</p></div>}
          {brand.contactEmail ? <a className="contact-email" href={`mailto:${brand.contactEmail}`}>{brand.contactEmail} <ArrowUpRight size={14} /></a> : null}
        </div>
        <div className="contact-form-panel">
          <div className="contact-form-panel__top"><span>WRITE A NOTE</span><span>01 / OPEN</span></div>
          <ContactForm />
          <p className="contact-form-panel__disclaimer">The form does not store submissions on this site. It will send only after a server-side webhook is configured.</p>
        </div>
      </div>
    </section>
  );
}
