export default function Card({
  children,
  className = '',
  variant = 'default',
  hover = false,
  as: Component = 'div',
  ...props
}) {
  const baseClasses =
    'rounded-[14px] relative overflow-hidden transition-colors duration-150';

  const variantClasses = {
    default: 'bg-surface border border-border',
    soft: 'bg-surface-muted border border-border',
    flat: 'bg-surface-muted border border-border',
    dark: 'bg-surface-card border border-border text-foreground',
    terminal: 'bg-[#0b0d14] border border-[#252c3b] text-[#eef0f5]',
  };

  const hoverClasses = hover ? 'hover:border-border-strong' : '';

  return (
    <Component
      className={`${baseClasses} ${variantClasses[variant] || variantClasses.default} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
