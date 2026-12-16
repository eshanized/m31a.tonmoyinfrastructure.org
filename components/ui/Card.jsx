export default function Card({
  children,
  className = '',
  variant = 'default',
  hover = false,
  ticked = false,
  as: Component = 'div',
  ...props
}) {
  const baseClasses = 'premium-card relative overflow-hidden rounded-large transition-all duration-300';

  const variantClasses = {
    default: 'bg-surface border border-border',
    soft: 'bg-surface-muted border border-border',
    flat: 'bg-surface-muted border border-border',
    dark: 'bg-surface-card border border-border text-foreground',
    terminal: 'bg-[#121719] border border-[#2d383c] text-[#e1e6e5]',
  };

  const hoverClasses = hover ? 'hover:border-border-strong' : '';

  return (
    <Component
      className={`${baseClasses} ${ticked ? 'ticked' : ''} ${variantClasses[variant] || variantClasses.default} ${hoverClasses} ${className}`}
      data-hover={hover ? 'true' : 'false'}
      {...props}
    >
      {children}
    </Component>
  );
}
