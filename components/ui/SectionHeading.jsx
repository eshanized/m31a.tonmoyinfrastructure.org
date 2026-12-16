import Reveal from '@/components/fx/Reveal';

export default function SectionHeading({
  index,
  label,
  title,
  description,
  action = null,
  className = '',
}) {
  return (
    <Reveal className={`section-heading ${className}`}>
      <div className="section-heading__meta">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__label">{label}</span>
      </div>
      <div className="section-heading__main">
        <h2 className="text-balance">{title}</h2>
        {description && <p className="text-pretty">{description}</p>}
        {action && <div>{action}</div>}
      </div>
    </Reveal>
  );
}
