"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export function ShareTools() {
  const [copied, setCopied] = useState(false);
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }
  function shareOnLinkedIn() {
    const url = new URL("https://www.linkedin.com/sharing/share-offsite/");
    url.searchParams.set("url", window.location.href);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="share-tools">
      <span>Share this note</span>
      <button type="button" onClick={copyLink} aria-label={copied ? "Link copied" : "Copy article link"}>
        {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        {copied ? "Copied" : "Copy link"}
      </button>
      <button type="button" onClick={shareOnLinkedIn} aria-label="Share article on LinkedIn">
        <Share2 size={14} aria-hidden="true" /> LinkedIn
      </button>
    </div>
  );
}
