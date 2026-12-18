import Link from "next/link";
import { ArrowUpRight, BrainCircuit, Blocks, GitBranch, Orbit } from "lucide-react";

const iconMap = { software: Blocks, ai: BrainCircuit, research: Orbit, public: GitBranch };

type Pillar = {
  number: string;
  icon: keyof typeof iconMap;
  title: string;
  description: string;
  href: string;
  label: string;
};

export function PillarCard({ pillar }: { pillar: Pillar }) {
  const Icon = iconMap[pillar.icon];
  return (
    <article className="pillar-card">
      <div className="pillar-card__top"><span>{pillar.number}</span><Icon size={22} strokeWidth={1.4} aria-hidden="true" /></div>
      <div className="pillar-card__copy"><h3>{pillar.title}</h3><p>{pillar.description}</p></div>
      <Link href={pillar.href} className="pillar-card__link" aria-label={pillar.label}>
        Explore <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}
