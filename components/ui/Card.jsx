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
    terminal: 'bg-[#141b1e] border border-[#37444a] text-[#dadada]',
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
