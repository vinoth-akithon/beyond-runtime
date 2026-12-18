import Image from "next/image";

/** Atmospheric hero art: positioned behind copy on narrow screens and weighted to the right on desktop. */
export function HeroVisual() {
  return (
    <div className="hero-background" aria-hidden="true">
      <Image
        className="hero-background__image"
        src="/images/beyond-runtime-hero.webp"
        alt=""
        fill
        priority
        sizes="100vw"
      />
      <span className="hero-background__scrim" />
    </div>
  );
}
