import Link from 'next/link';

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  disabled = false,
  target,
  rel,
  type = 'button',
  ariaLabel,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center font-display font-medium select-none rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 ease-out active:scale-[0.98] shrink-0';

  const sizeClasses = {
    sm: 'text-[13px] h-9 px-3 gap-2',
    md: 'text-sm h-10 px-4 gap-2',
    lg: 'text-[15px] h-11 px-5 gap-2',
  };

  const variantClasses = {
    primary: 'bg-foreground text-background hover:opacity-90',
    accent: 'bg-accent text-accent-foreground hover:bg-accent-hover',
    crimson: 'bg-red-600 text-white hover:bg-red-700',
    secondary: 'bg-surface-muted text-foreground hover:border-border-strong border border-border',
    outline: 'border border-border text-foreground hover:bg-surface-muted hover:border-border-strong',
    ghost: 'text-foreground-muted hover:text-foreground hover:bg-surface-muted',
    dark: 'bg-surface-card text-foreground border border-border hover:bg-surface-muted',
  };

  const combinedClasses = `${baseClasses} ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.primary} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      )}
    </>
  );

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('//');
    return (
      <Link
        href={href}
        target={target || (isExternal ? '_blank' : undefined)}
        rel={rel || (isExternal ? 'noopener noreferrer' : undefined)}
        className={combinedClasses}
        aria-label={ariaLabel}
        {...props}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      aria-label={ariaLabel}
      {...props}
    >
      {content}
    </button>
  );
}
