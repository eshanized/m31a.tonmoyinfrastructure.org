export default function Card({
  children,
  className = '',
  variant = 'default',
  hover = false,
  ticked = false,
  as: Component = 'div',
  ...props
}) {
  const baseClasses = 'relative overflow-hidden rounded-large transition-colors duration-200';

  const variantClasses = {
    default: 'bg-surface border border-border',
    soft: 'bg-surface-muted border border-border',
    flat: 'bg-surface-muted border border-border',
    dark: 'bg-surface-card border border-border text-foreground',
    terminal: 'bg-[#061120] border border-[#1d3a5c] text-[#e8f0ff]',
  };

  const hoverClasses = hover ? 'hover:border-border-strong' : '';

  return (
    <Component
      className={`${baseClasses} ${ticked ? 'ticked' : ''} ${variantClasses[variant] || variantClasses.default} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
