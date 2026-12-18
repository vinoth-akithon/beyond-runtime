export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className = "",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`section-heading ${className}`}>
      <span className="eyebrow"><span className="eyebrow__dash" />{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
