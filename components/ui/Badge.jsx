export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  icon: Icon,
  className = '',
}) {
  const baseClasses = `badge ${size === 'sm' ? 'badge-sm' : size === 'lg' ? 'badge-lg' : 'badge-md'}`;

  const variantClasses = {
    default: '',
    accent: 'badge-accent',
    success: 'badge-success',
    warning: 'border-warning/40 text-warning bg-warning/5',
    outline: 'border-border text-foreground',
    dark: 'border-border-strong text-foreground',
    soft: 'bg-surface-muted text-foreground-muted',
    terminal: 'border-[#2d383c] bg-[#121719] text-[#aeb8b7]',
    redline: 'badge-redline',
  };

  return (
    <span
      className={`${baseClasses} ${variantClasses[variant] ?? ''} ${className}`}
    >
      {Icon ? <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" /> : null}
      <span>{children}</span>
    </span>
  );
}
