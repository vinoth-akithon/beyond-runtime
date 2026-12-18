import Image from "next/image";
import Link from "next/link";

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <Link className={`brand-lockup${compact ? " brand-lockup--compact" : ""}`} href="/" aria-label="Beyond Runtime home">
      <Image
        className="brand-lockup__mark"
        src="/brand/beyond-runtime-mark.png"
        alt=""
        width={200}
        height={172}
        priority={!compact}
      />
      <Image
        className="brand-lockup__wordmark"
        src="/brand/beyond-runtime-wordmark.png"
        alt="Beyond Runtime"
        width={283}
        height={116}
        priority={!compact}
      />
    </Link>
  );
}
