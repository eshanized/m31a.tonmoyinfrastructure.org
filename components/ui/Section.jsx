import Container from './Container';

export default function Section({
  id,
  children,
  className = '',
  containerClassName = '',
  containerSize = 'default',
  spacing = 'default',
  background = 'transparent',
}) {
  const spacingClasses = {
    none: '',
    compact: 'section-compact',
    default: 'section-default',
    spacious: 'section-spacious',
  };

  const bgClasses = {
    transparent: '',
    surface: 'bg-surface',
    soft: 'section-soft',
    subtle: 'bg-surface-muted',
    dark: 'bg-background-dark text-foreground-inverse border-y border-border-dark',
  };

  return (
    <section
      id={id}
      data-blueprint-section
      className={`relative w-full section ${spacingClasses[spacing] || spacingClasses.default} ${bgClasses[background] || bgClasses.transparent} ${className}`}
    >
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}