import type { Project } from "@/lib/projects";

export function ProjectArtwork({ project, className = "" }: { project: Project["artwork"]; className?: string }) {
  return (
    <div className={`project-art project-art--${project} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 600 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        {project === "trace" ? (
          <>
            <path d="M82 255H511" stroke="rgba(196,216,255,.2)" />
            <path d="M112 84V278M235 117V278M360 64V278M485 135V278" stroke="rgba(196,216,255,.16)" />
            <path d="M112 108C177 108 168 196 235 196S291 88 360 88S418 220 485 220" stroke="#3382F6" strokeWidth="2" />
            <circle cx="112" cy="108" r="8" fill="#3382F6" /><circle cx="235" cy="196" r="8" fill="#C5D7FF" />
            <circle cx="360" cy="88" r="8" fill="#885CF6" /><circle cx="485" cy="220" r="8" fill="#A9C6FF" />
            <rect x="73" y="50" width="80" height="26" rx="13" stroke="rgba(196,216,255,.3)" />
            <rect x="315" y="35" width="90" height="26" rx="13" stroke="rgba(196,216,255,.3)" />
          </>
        ) : null}
        {project === "atlas" ? (
          <>
            <path d="M155 171L300 82L445 171L300 260L155 171Z" stroke="rgba(196,216,255,.35)" />
            <path d="M155 171V90L300 27L445 90V171M155 171V252L300 313L445 252V171" stroke="rgba(196,216,255,.18)" />
            <path d="M300 82V260M155 90L300 171L445 90M155 252L300 171L445 252" stroke="#3382F6" />
            <circle cx="300" cy="82" r="8" fill="#C5D7FF" /><circle cx="155" cy="171" r="8" fill="#3382F6" />
            <circle cx="445" cy="171" r="8" fill="#885CF6" /><circle cx="300" cy="260" r="8" fill="#A9C6FF" />
            <circle cx="300" cy="171" r="10" fill="#0A0F1C" stroke="#885CF6" strokeWidth="3" />
          </>
        ) : null}
        {project === "lab" ? (
          <>
            <path d="M101 241C144 241 156 174 204 174C252 174 258 237 310 237C362 237 373 114 424 114C469 114 482 168 520 168" stroke="#3382F6" strokeWidth="2" />
            <path d="M101 273H520M101 75H520" stroke="rgba(196,216,255,.17)" />
            <path d="M157 75V273M262 75V273M367 75V273M472 75V273" stroke="rgba(196,216,255,.1)" />
            <circle cx="204" cy="174" r="8" fill="#885CF6" /><circle cx="310" cy="237" r="8" fill="#C5D7FF" />
            <circle cx="424" cy="114" r="8" fill="#3382F6" />
            <path d="M157 140L262 198L367 163L472 101" stroke="rgba(203,220,255,.22)" strokeDasharray="4 6" />
          </>
        ) : null}
      </svg>
      <span className="project-art__glow" />
    </div>
  );
}
