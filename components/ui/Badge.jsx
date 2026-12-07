export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  icon: Icon,
  className = '',
}) {
  const baseClasses =
    'inline-flex items-center font-mono font-normal rounded-[6px] transition-colors select-none';

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1.5 leading-4',
    md: 'text-xs px-2.5 py-1 gap-1.5 leading-4',
    lg: 'text-xs px-3 py-1 gap-2 leading-4',
  };

  const variantClasses = {
    default: 'bg-surface-muted text-foreground-muted border border-border',
    accent: 'bg-accent-subtle text-accent border border-accent/30',
    success: 'bg-success-subtle text-success border border-success/30',
    warning: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20',
    outline: 'border border-border text-foreground bg-transparent',
    dark: 'bg-surface-card text-foreground-muted border border-border',
  };

  return (
    <span
      className={`${baseClasses} ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.default} ${className}`}
    >
      {Icon ? <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" /> : null}
      <span>{children}</span>
    </span>
  );
}
