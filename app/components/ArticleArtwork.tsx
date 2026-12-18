import type { ArticleArtwork as ArticleArtworkType } from "@/lib/articles";

/** Decorative, topic-specific vector artwork. Titles and labels are rendered as real page text, never baked into the illustration. */
export function ArticleArtwork({ artwork, index = "01", className = "" }: { artwork: ArticleArtworkType; index?: string; className?: string }) {
  return (
    <div className={`article-art article-art--${artwork} ${className}`} data-index={index} aria-hidden="true">
      <svg className="article-art__drawing" viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg">
        {artwork === "agents" ? (
          <>
            <circle cx="320" cy="181" r="116" stroke="rgba(203,220,255,.20)" />
            <circle cx="320" cy="181" r="74" stroke="rgba(203,220,255,.16)" strokeDasharray="3 9" />
            <path d="M88 245C166 233 193 102 306 118C400 131 420 266 545 244" stroke="#3382F6" strokeWidth="1.5" />
            <path d="M123 105C205 142 225 268 321 265C417 263 435 114 525 111" stroke="#885CF6" strokeWidth="1.5" />
            <circle cx="88" cy="245" r="7" fill="#3382F6" /><circle cx="306" cy="118" r="8" fill="#9DBDFF" />
            <circle cx="545" cy="244" r="7" fill="#885CF6" /><circle cx="123" cy="105" r="5" fill="#D7E6FF" />
            <circle cx="321" cy="265" r="8" fill="#3382F6" /><circle cx="525" cy="111" r="5" fill="#B79FFF" />
            <path d="M320 18V342M48 181H592" stroke="rgba(203,220,255,.09)" />
          </>
        ) : null}
        {artwork === "mcp" ? (
          <>
            <path d="M114 260L228 194L342 260L456 194L570 260" stroke="rgba(203,220,255,.28)" />
            <path d="M114 260V128L228 62L342 128V260M342 128L456 62L570 128V260" stroke="rgba(203,220,255,.25)" />
            <path d="M228 194V62M456 194V62" stroke="rgba(203,220,255,.18)" />
            <path d="M114 128L228 194L342 128L456 194L570 128" stroke="#3382F6" strokeWidth="2" />
            <path d="M228 62L342 128L456 62" stroke="#885CF6" strokeWidth="2" />
            <circle cx="114" cy="128" r="6" fill="#3382F6" /><circle cx="342" cy="128" r="7" fill="#C5D7FF" />
            <circle cx="570" cy="128" r="6" fill="#885CF6" /><circle cx="228" cy="62" r="5" fill="#D7E6FF" />
            <circle cx="456" cy="62" r="5" fill="#B79FFF" />
          </>
        ) : null}
        {artwork === "systems" ? (
          <>
            <circle cx="319" cy="181" r="135" stroke="rgba(203,220,255,.17)" />
            <circle cx="319" cy="181" r="98" stroke="#3382F6" strokeWidth="1.5" strokeDasharray="140 45 90 60" transform="rotate(-34 319 181)" />
            <circle cx="319" cy="181" r="56" stroke="#885CF6" strokeWidth="1.5" strokeDasharray="92 40 46 160" transform="rotate(12 319 181)" />
            <path d="M72 181H566M319 28V334" stroke="rgba(203,220,255,.1)" />
            <path d="M148 276L246 220L319 244L424 120L501 150" stroke="#C5D7FF" strokeWidth="1.5" />
            <circle cx="246" cy="220" r="6" fill="#3382F6" /><circle cx="424" cy="120" r="7" fill="#885CF6" />
            <circle cx="319" cy="244" r="5" fill="#F4F7FF" />
          </>
        ) : null}
        {artwork === "research" ? (
          <>
            <path d="M65 272C128 255 151 218 202 215C273 210 276 288 344 283C405 278 412 209 470 194C518 182 553 199 587 168" stroke="#3382F6" strokeWidth="1.5" />
            <path d="M65 244C128 227 151 190 202 187C273 182 276 260 344 255C405 250 412 181 470 166C518 154 553 171 587 140" stroke="rgba(199,218,255,.42)" />
            <path d="M65 216C128 199 151 162 202 159C273 154 276 232 344 227C405 222 412 153 470 138C518 126 553 143 587 112" stroke="#885CF6" strokeWidth="1.5" />
            <path d="M65 188C128 171 151 134 202 131C273 126 276 204 344 199C405 194 412 125 470 110C518 98 553 115 587 84" stroke="rgba(199,218,255,.25)" />
            <circle cx="344" cy="227" r="6" fill="#3382F6" /><circle cx="470" cy="138" r="6" fill="#885CF6" />
            <path d="M78 298H576M78 78H576" stroke="rgba(203,220,255,.10)" />
          </>
        ) : null}
      </svg>
      <span className="article-art__corner" />
    </div>
  );
}
